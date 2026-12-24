import type { DeepProfile } from "../deepTypes";

export const quantumMaxCut: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "Two problems called Max-Cut, and which one this page covers",
      body: [
        "Classical Max-Cut takes a graph and asks for a split of its vertices into two sides that cuts as many edges as possible. On a quantum computer it is usually attacked with QAOA or with annealing, and the answer is still a bit string. That problem is covered in depth elsewhere on QuantumAtlas: the QAOA algorithm page, the lessons “QAOA: The Quantum Approximate Optimization Algorithm, Explained with Max-Cut” and “Project: Max-Cut with QAOA”, and the Max-Cut Lab with its guides. None of that material is repeated here.",
        "Quantum Max-Cut, abbreviated QMC, is the name Gharibian and Parekh gave in 2019 to a quantum generalisation. Each vertex carries a qubit instead of a bit, and each edge rewards its two qubits for being in the singlet state (|01⟩ − |10⟩)/√2. The quantity to maximise is the largest eigenvalue of the resulting Hamiltonian, and the states that reach it are usually entangled across the whole graph. Physicists know the same operator as the antiferromagnetic Heisenberg model, studied for its ground state.",
        "The bridge between the two is exact. If every Bloch vector is forced to point along ±z, a QMC state is a bit string, each cut edge scores 1, each uncut edge scores 0, and the energy equals the cut. So every cut is a QMC state, Max-Cut is the special case in which only the ZZ part of each edge term is kept, and λmax(H) is at least the Max-Cut value. The interest of QMC lies in how much higher than the cut the quantum optimum can go, and how hard it is to get close to it.",
      ],
    },
    {
      heading: "The singlet-projector Hamiltonian in its three common normalisations",
      body: [
        "The edge term is built from the three two-qubit Pauli products. On two qubits the operator XX + YY + ZZ has eigenvalue −3 on the singlet and +1 on each of the three triplet states (|00⟩, |11⟩ and (|01⟩ + |10⟩)/√2). Any affine function of it that is zero on the triplets and positive on the singlet is a valid QMC edge term, and papers differ only in the scale factor.",
        "This page follows Apte, Lee, Marwaha, Parekh and Sud (2025), who write hᵢⱼ = ½(IᵢIⱼ − XᵢXⱼ − YᵢYⱼ − ZᵢZⱼ) = 2|ψ⁻⟩⟨ψ⁻|. With that choice a cut edge scores 1 and the singlet scores 2, which makes comparison with Max-Cut direct. Gharibian and Parekh (2019) use I − XX − YY − ZZ, twice as large. Approximation ratios are unchanged by the scale, but absolute energies quoted from different papers are not comparable without converting.",
      ],
      table: {
        caption: "Edge-term conventions for Quantum Max-Cut and the values they assign (values computed for this page; S·S uses Sᵢ = σᵢ/2)",
        headers: ["Convention", "Edge term", "Singlet", "Each triplet", "Best product state on one edge", "Uniformly mixed state"],
        rows: [
          ["Gharibian and Parekh 2019", "I − XX − YY − ZZ", "4", "0", "2", "1"],
          ["This page; Apte et al. 2025", "½(I − XX − YY − ZZ)", "2", "0", "1", "½"],
          ["Singlet projector", "¼(I − XX − YY − ZZ)", "1", "0", "½", "¼"],
          ["Heisenberg bond energy", "Sᵢ·Sⱼ = ¼(XX + YY + ZZ)", "−¾", "+¼", "−¼ (antiparallel)", "0"],
        ],
      },
      after: [
        "The last row gives the translation to physics. With unit weights, H = m/2 − 2Σ Sᵢ·Sⱼ, an identity checked numerically for the wheel graph used below, so maximising H over states is the same problem as finding the ground energy E₀ of the antiferromagnetic Heisenberg model Σ Sᵢ·Sⱼ, with λmax(H) = m/2 − 2E₀. The site’s Heisenberg model entry treats that model on rings; this page uses the optimisation view and arbitrary graphs.",
        "The uniformly mixed column explains the baseline Gharibian and Parekh mention: picking a random state, or the maximally mixed state, gives a quarter of the per-edge maximum, the analogue of a random cut getting half of the edges.",
      ],
    },
    {
      heading: "What Gharibian and Parekh proved in 2019",
      body: [
        "The 2019 paper treats a family of edge terms I − αXX − βYY − γZZ with α, β, γ in {0, 1}: one nonzero coefficient is classical Max-Cut, two is the XY model, three is QMC. Its algorithm has three stages. First it solves the first level of a non-commutative Lasserre hierarchy, an SDP over a real 3n × 3n moment matrix with entries M(ik, jl) standing for tr(ρσᵢₖσⱼₗ), unit diagonal, an antisymmetry condition between different Paulis on the same qubit, and positive semidefiniteness. Second, it factorises the matrix into unit vectors and projects them with a random Gaussian matrix onto α + β + γ dimensions, normalising each result. Third, it reads the normalised vectors yᵢ as Bloch vectors: qubit i gets ½(I + yᵢ,₁X + yᵢ,₂Y + yᵢ,₃Z), and the output is the product of these one-qubit states.",
        "For QMC the moment-matrix SDP can be simplified. Its objective only uses the sums Σₖ M(ik, jk), so averaging any feasible matrix over rotations of the three Pauli axes keeps it feasible and keeps its value, and the averaged matrix has the form δₖₗ Gᵢⱼ for a Gram matrix G of unit vectors. The bound therefore equals the maximum of Σ wᵢⱼ ½(1 − 3vᵢ·vⱼ) over unit vectors vᵢ, the form used for all SDP values on this page. Each edge term is at most 2, reached when vᵢ = −vⱼ.",
        "The rounding analysis rests on one function. If two unit vectors have inner product t, their images under a random projection to r dimensions, after normalisation, have expected inner product F(r, t) = (2/r)(Γ((r + 1)/2)/Γ(r/2))² · t · ₂F₁(½, ½; r/2 + 1; t²), a formula Gharibian and Parekh take from Briët, de Oliveira Filho and Vallentin. For r = 3 the prefactor is 8/(3π) ≈ 0.8488. An edge whose SDP vectors have inner product t contributes ½(1 − 3t) to the bound and ½(1 − F(3, t)) in expectation to the rounded state, so the guarantee is the minimum over t in [−1, 1/3) of (1 − F(3, t))/(1 − 3t).",
        "Recomputed for this page on a grid of 200,001 points, that minimum is 0.49877, at t ≈ −0.966: the paper’s 0.498. The same paper reports 0.649 for the XY model and 0.878 for the Max-Cut case, the latter matching Goemans and Williamson. It also proves a ceiling for any product-state method: on some instances the best product state reaches only 2/(1 + α + β + γ) of the optimum, which is 1 for Max-Cut, 2/3 for XY and 1/2 for QMC. A single edge shows the QMC case: the best product state scores 1, the singlet 2.",
      ],
      bullets: [
        "F(3, −1) = −1: vectors that are exactly opposite stay opposite after projection, so edges the SDP treats as perfect singlets become perfect antiparallel product pairs, scoring 1 of 2.",
        "F(3, −½) = −0.4360 and F(3, −⅓) = −0.2862 (computed for this page): projection shrinks inner products towards zero, which is where the loss of the rounding comes from.",
        "Because 0.498 is below the 1/2 product-state ceiling, Gharibian and Parekh describe their algorithm as almost optimal among product-state methods; Parekh and Thompson closed the gap in 2022.",
      ],
    },
    {
      heading: "The five-vertex wheel traced: exact energy, cuts, product states and the bound",
      body: [
        "The instance for this page is the wheel W₅: vertex 0 is a hub joined by spokes to vertices 1, 2, 3 and 4, which form the rim cycle 1–2–3–4–1. It has n = 5 qubits and m = 8 unit-weight edges. It was chosen because it mixes two kinds of edge (each spoke lies on two triangles, each rim edge on one) and because none of the site’s Max-Cut or Heisenberg pages use it.",
        "Step 1, exact answer. Building H as a 32 × 32 matrix and diagonalising it gives the eigenvalues 0, 3, 4, 5, 6 and 8. The maximum λmax(H) = 8 belongs to a four-dimensional eigenspace with total spin ½, two independent spin-½ doublets. In Heisenberg language the ground energy of Σ Sᵢ·Sⱼ is (4 − 8)/2 = −2. Because the top eigenspace is degenerate, single eigenvectors do not share the wheel’s symmetry; averaging over the whole eigenspace does, and gives 0.75 on every spoke and 1.25 on every rim edge.",
        "Step 2, classical cuts. A brute force over all 32 strings gives Max-Cut = 6, reached by 4 strings: the rim alternates, cutting all four rim edges, and the hub sits on either side, cutting two spokes. Putting the hub alone on one side cuts only the four spokes.",
        "Step 3, best product state. A product state is fixed by five Bloch vectors. Maximising Σ ½(1 − uᵢ·uⱼ) from 200 random starts gives a best value of 6.25. In the optimum, rim neighbours have uᵢ·uⱼ = −0.875 (151.0° apart) and the hub has inner product −0.25 (104.5°) with every rim vector. The rim no longer alternates perfectly, giving up a little on each rim edge in exchange for more on the spokes. Anshu, Gosset and Morenz note that the best product energy always lies between the Max-Cut value and the Goemans–Williamson SDP value; on the wheel those are 6 and 6.25, and the product optimum sits at the upper end.",
        "Step 4, the SDP bound. Maximising Σ ½(1 − 3vᵢ·vⱼ) over unit vectors in five dimensions gives 10.75, with the same inner products as the product optimum: −0.25 on spokes, −0.875 on the rim. A dual certificate (a diagonal matrix whose difference from the cost matrix is positive semidefinite to within 2 × 10⁻⁷) confirms the value. The bound overestimates the truth by a factor of 10.75/8 = 1.34.",
      ],
      table: {
        caption: "Per-edge energies on the wheel W₅, edge term ½(I − XX − YY − ZZ) (all values computed for this page; the top-eigenspace column averages over the four degenerate optimal states)",
        headers: ["Edge type (count)", "Exact optimum", "Two rim singlets + free hub", "Best product state", "GP rounding, expected", "Basic SDP", "Best cut (average)"],
        rows: [
          ["Spoke (4)", "0.75", "0.5", "0.625", "0.607", "0.875", "0.5"],
          ["Rim (4)", "1.25", "1.25", "0.9375", "0.911", "1.8125", "1"],
          ["Total (8)", "8", "7", "6.25", "6.073", "10.75", "6"],
          ["Share of λmax = 8", "1", "0.875", "0.781", "0.759", "1.344", "0.750"],
        ],
      },
      after: [
        "The second column is the state with singlets on rim edges 1–2 and 3–4 and the hub in |0⟩. Matched rim edges score 2, every other edge ½, because each qubit inside a singlet has a maximally mixed reduced state. On the rim this matching state already equals the exact optimum’s total of 5; it loses only on the spokes, 2 against 3. That is the pattern the matching algorithms exploit: singlets win where they sit, and the art is keeping enough single-qubit direction elsewhere.",
      ],
    },
    {
      heading: "Rounding the wheel’s SDP vectors, and the code that checks the answer",
      body: [
        "Gharibian–Parekh rounding takes the five SDP vectors, multiplies them by a 3 × 5 matrix of independent standard normal entries, normalises, and uses the results as Bloch vectors. Its expected value follows from F(3, t) edge by edge. For spokes, t = −0.25 gives F = −0.2136 and an expected edge value of 0.6068; for rim edges, t = −0.875 gives F = −0.8229 and 0.9114. The total is 4 × 0.6068 + 4 × 0.9114 = 6.073. A Monte Carlo run with 200,000 random projections gave 6.0734, in agreement.",
        "Read the result in two ways. Relative to its own certificate, the rounding achieves 6.073/10.75 = 0.565 of the SDP bound, comfortably above the 0.498 worst case, because no wheel edge has t near −0.966, the worst point of the analysis. Relative to the truth it achieves 6.073/8 = 0.759. An algorithm user never sees the second number on a large graph, only the first, which is why published ratios are stated against the bound.",
        "The rounding also lands slightly below the best product state (6.073 against 6.25), so on this graph the randomness costs about 3%. For classical Max-Cut the analogous Goemans–Williamson hyperplane rounding of the wheel’s Max-Cut SDP vectors (the same inner products, edge value arccos(t)/π) gives 4 × 0.5804 + 4 × 0.8391 = 5.678 in expectation, 0.946 of the best cut.",
      ],
      code: {
        caption: "Exact maximum, best product state and classical Max-Cut for the wheel W₅. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: “exact max energy: 8.0”, “best product state: 6.25”, “classical Max-Cut: 6”.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "from scipy.optimize import minimize",
          "I2 = np.eye(2); P = [np.array([[0, 1], [1, 0]]), np.array([[0, -1j], [1j, 0]]), np.diag([1., -1])]",
          "n = 5  # wheel: hub 0, rim 1-2-3-4",
          "E = [(0, 1), (0, 2), (0, 3), (0, 4), (1, 2), (2, 3), (3, 4), (4, 1)]",
          "op = lambda d: reduce(np.kron, [d.get(k, I2) for k in range(n)])",
          "H = sum(0.5 * (np.eye(2**n) - sum(op({i: s, j: s}) for s in P)) for i, j in E)",
          "print('exact max energy:', round(np.linalg.eigvalsh(H)[-1], 6))",
          "def prod(p):  # product state: Bloch vectors u_i, edge value (1 - u_i.u_j)/2",
          "    u = p.reshape(n, 3); u = u / np.linalg.norm(u, axis=1, keepdims=True)",
          "    return -sum((1 - u[i] @ u[j]) / 2 for i, j in E)",
          "rng = np.random.default_rng(7)",
          "best = min(minimize(prod, rng.normal(size=3 * n)).fun for _ in range(200))",
          "print('best product state:', round(-best, 6))",
          "cut = max(sum((b >> i & 1) != (b >> j & 1) for i, j in E) for b in range(2**n))",
          "print('classical Max-Cut:', cut)",
        ],
      },
    },
    {
      heading: "Small graphs side by side: where product states and cuts fall short",
      body: [
        "The wheel is one point. The table below puts it next to four smaller graphs, computed the same way, to show three effects that recur in the literature: the factor-2 loss on an isolated edge, the looseness of the basic SDP, and the fact that bipartite graphs, trivial for classical Max-Cut, are not trivial for QMC.",
      ],
      table: {
        caption: "Exact Quantum Max-Cut values and simple baselines on small graphs, edge term ½(I − XX − YY − ZZ) (all values computed for this page by exact diagonalisation, brute-force cuts, 150-start optimisation and an SDP dual check)",
        headers: ["Graph", "n", "m", "Max-Cut", "Best product", "Basic SDP bound", "λmax(H)", "Spin of top states", "Best product / λmax"],
        rows: [
          ["Single edge", "2", "1", "1", "1", "2", "2", "0", "0.500"],
          ["Triangle", "3", "3", "2", "2.25", "3.75", "3", "½ (4 states)", "0.750"],
          ["Star K₁,₃", "4", "3", "3", "3", "6", "4", "1 (3 states)", "0.750"],
          ["Complete bipartite K₂,₃", "5", "6", "6", "6", "12", "8", "½ (2 states)", "0.750"],
          ["Wheel W₅", "5", "8", "6", "6.25", "10.75", "8", "½ (4 states)", "0.781"],
        ],
      },
      after: [
        "On both bipartite graphs the best cut takes every edge and the best product state can do no better than the cut, yet the quantum optimum is a third higher. The basic SDP is loosest there too: on K₁,₃ and K₂,₃ it gives twice the cut and 1.5 times λmax, because it can set every edge to t = −1 at once, something no quantum state can do once a qubit has two neighbours. That is monogamy of entanglement in numerical form, and it is the reason Parekh and Thompson turned to the level-2 hierarchy, which can enforce monogamy constraints that level 1 misses.",
        "On the triangle the best product state (three Bloch vectors 120° apart, 2.25) beats the best cut (2), the same effect as on the wheel: rotating out of the z axis lets frustrated edges share the loss.",
      ],
    },
    {
      heading: "From 0.498 to 0.611: the published guarantees, paper by paper",
      body: [
        "Every algorithm in the table runs in polynomial time on a classical computer and outputs a classical description of a quantum state together with a bound. What changes from row to row is the kind of state allowed and the relaxation used to certify it. The ratios are worst-case guarantees over all graphs with non-negative weights unless the row says otherwise.",
      ],
      table: {
        caption: "Approximation guarantees for Quantum Max-Cut (authors’ reported values; where a number is quoted from a later paper’s abstract, the last column says so)",
        headers: ["Year", "Authors", "Guarantee", "Output states", "Basis for the number on this page"],
        rows: [
          ["2019", "Gharibian, Parekh", "0.498", "Product states from projected SDP vectors", "Full text opened; minimum recomputed as 0.49877"],
          ["2020", "Anshu, Gosset, Morenz", "at least 0.53", "Tensor products of few-qubit states", "Own abstract; King’s abstract quotes 0.531"],
          ["2021", "Parekh, Thompson", "0.533", "Rounding using the level-2 quantum Lasserre hierarchy", "Quoted in King’s abstract; their own abstract gives no number"],
          ["2022", "Lee", "0.562", "Entangled states, general graphs", "Quoted in the Lee–Parekh 2024 abstract"],
          ["2022", "Parekh, Thompson", "1/2", "Product states; optimal among product states", "Own abstract"],
          ["2022 (posted)", "King", "0.582, triangle-free graphs only", "SDP-guided variational circuit applied to a product state", "Own abstract"],
          ["2024", "Lee, Parekh", "0.595", "Products of at most two-qubit states on a maximum-weight matching", "Own abstract"],
          ["2025", "Apte, Lee, Marwaha, Parekh, Sud", "0.611 (0.610 without their strengthened bound)", "Matched pairs partially entangled, Bloch directions kept", "ESA 2025 paper, opened in HTML"],
        ],
      },
      after: [
        "Two features stand out. Parekh and Thompson’s 1/2 product-state result rests on a nonlinear monogamy-of-entanglement inequality on a triangle derived from level 2 of the quantum Lasserre hierarchy, which bounds the true optimum more tightly than level 1. And the 2024 and 2025 algorithms are simpler than the 2022 ones in output: Lee and Parekh point out that their state is a product of at most two-qubit states, whereas earlier records needed fully entangled outputs. Apte and co-authors interpolate between product states and singlet matchings by entangling matched pairs only partially while keeping each qubit’s Bloch direction, and cite an intermediate 0.603 result.",
        "A related problem appears in the same papers: the EPR Hamiltonian, which King describes as an intermediate problem that isolates some quantum features of local Hamiltonian problems. King gives a 1/√2 approximation for it on all graphs, and Apte and co-authors (1 + √5)/4 ≈ 0.809, both far above what is known for QMC itself.",
      ],
    },
    {
      heading: "Hardness: QMA, unique games, and why exact answers run out at about 40 qubits",
      body: [
        "Deciding λmax(H) to inverse-polynomial accuracy is QMA-hard for non-negative weights; Gharibian and Parekh state this with references to earlier work, and Apte and co-authors restate it. QMA is the quantum analogue of NP (see the dictionary entry), so no efficient exact algorithm, classical or quantum, is expected.",
        "For approximation the best evidence is conditional. Hwang, Neeman, Parekh, Thompson and Wright (2021) generalise Borell’s Gaussian noise-stability inequality from ±1-valued functions to unit-vector-valued ones and conjecture the extremal function; they prove the conjecture only when the input and output dimensions coincide. Assuming it and the unique games conjecture, they show three things: the basic SDP has an integrality gap of 0.498, so Gharibian–Parekh rounding is the best that relaxation allows; approximating the best product-state value beyond 0.956 is unique-games hard; and approximating the true, entangled optimum beyond 0.956 is equally hard. The gap between 0.611 and 0.956 is the main open question in the area.",
        "Without hardness theory, the practical wall is size. Exact diagonalisation can use conservation of total Sᶻ, which splits the space into blocks, but the largest block grows almost as fast as 2ⁿ. The SDPs, by contrast, stay polynomial: the basic one needs a matrix of side 3n (or n in vector form), and a relaxation indexed by all Pauli words on at most two qubits needs side 1 + 3n + 9n(n − 1)/2.",
      ],
      table: {
        caption: "Sizes of the exact problem and of SDP relaxations against the number of qubits n (counts computed for this page; the last column counts Pauli words acting on at most two qubits, the natural index set for a level-2 relaxation)",
        headers: ["n", "Hilbert space 2ⁿ", "Largest Sᶻ block C(n, ⌊n/2⌋)", "Basic SDP, moment form 3n", "Basic SDP, vector form n", "Pauli words on ≤ 2 qubits"],
        rows: [
          ["5", "32", "10", "15", "5", "106"],
          ["10", "1,024", "252", "30", "10", "436"],
          ["20", "1,048,576", "184,756", "60", "20", "1,771"],
          ["40", "1.10 × 10¹²", "1.38 × 10¹¹", "120", "40", "7,141"],
          ["100", "1.27 × 10³⁰", "1.01 × 10²⁹", "300", "100", "44,851"],
        ],
      },
      after: [
        "The table is why claims about QMC on large graphs are always stated against a bound rather than against the true optimum: past roughly 40 qubits nobody can compute the true optimum of a general instance to check.",
      ],
    },
    {
      heading: "Quantum circuits for QMC: what has been simulated and what has not been run",
      body: [
        "A quantum computer could, in principle, prepare high-energy states of H directly and measure their energy. The difficulty is that QMC’s Hamiltonian commutes with global rotations of all spins, so its eigenstates have definite total spin. Kannan, King and Zhou (arXiv 2412.09221, posted December 2024) point out that an ansatz which respects this symmetry stays in the total-spin sector of its starting state and can get stuck. Their Hamiltonian QAOA adds a symmetry-breaking driver D = Σ sᵥXᵥ with signs sᵥ = ±1, starts from a product of X eigenstates with those signs, and suggests choosing the signs from a classical Max-Cut.",
        "Their results are numerical. On 1D Heisenberg rings the depth-5 circuit reached an energy density of −1.3717 in their normalisation, against about −1.386 for the infinite chain and −1.3090 for the SDP-based method they compare with; 4-site rings were solved exactly at depth 4 and 6-site rings at depth 7, and they conjecture that depth O(N) suffices on an N-site ring. On Erdős–Rényi and random 3-regular graphs they report that depth 2 substantially outperforms both the SDP algorithm and the Anshu–Gosset–Morenz algorithm. No hardware run appears in the paper.",
        "Among the sources opened for this page, no experiment reports a QMC approximation ratio measured on quantum hardware. Heisenberg ground-state preparation on small lattices is a common demonstration topic in physics, but a device result on a QMC instance would need to be compared with the SDP bound and with the classical 0.611 algorithm on the same graph to say anything about QMC.",
      ],
    },
    {
      heading: "How to read a claim about Quantum Max-Cut",
      body: [
        "Most confusion comes from the name and from the normalisation. The checks below separate a statement about QMC from a statement about classical Max-Cut, and a worst-case guarantee from a result on one instance.",
      ],
      bullets: [
        "Which problem? If the output is a bit string or a cut, the claim is about classical Max-Cut, and the QAOA page and the Max-Cut Lab are the right comparison.",
        "Which normalisation? Convert energies to one edge-term scale before comparing numbers from different papers; a factor of 2 or 4 is common.",
        "Against what? A ratio against the SDP bound is a certificate; a ratio against λmax is only available on small graphs; a ratio against another heuristic says little.",
        "Worst case or instance? 0.611 is a guarantee over all graphs. The wheel shows how far a single instance can be from the worst case: 0.759 for the 2019 rounding, which guarantees only 0.498.",
        "Classical or quantum? The record algorithms are classical. A quantum result needs a run on hardware, a stated graph family, and a comparison with those algorithms at the same size.",
        "Conditional or proved? The 0.956 limit depends on two conjectures; QMA-hardness of the exact problem does not.",
      ],
    },
  ],
  refs: [
    { title: "Almost optimal classical approximation algorithms for a quantum generalization of Max-Cut", url: "https://arxiv.org/pdf/1909.08846", publisher: "arXiv PDF (S. Gharibian, O. Parekh), v1 19 September 2019", note: "Opened 24 December 2026. Full text: edge terms I − αXX − βYY − γZZ with maximisation of λmax, the level-1 moment-matrix SDP and its constraints, Gaussian projection to α + β + γ dimensions and the product-state construction, the function F(r, t) attributed to Briët, de Oliveira Filho and Vallentin, the ratios 0.878, 0.649 and 0.498, the product-state ceiling 2/(1 + α + β + γ), the random-assignment value 1/4, and the QMA-hardness and bipartite remarks." },
    { title: "Beyond product state approximations for a quantum analogue of Max Cut", url: "https://arxiv.org/abs/2003.14394", publisher: "arXiv (A. Anshu, D. Gosset, K. Morenz); DOI 10.4230/LIPIcs.TQC.2020.7", note: "Opened 24 December 2026. Abstract page: best product energy between the Max-Cut value and the Goemans–Williamson SDP value, the 0.498 prior result and the 1/2 product-state instances, the ratio of at least 0.53 from tensor products of few-qubit states, and shallow circuits beating product states on 3- and 4-regular graphs; submitted 31 March 2020." },
    { title: "Application of the Level-2 Quantum Lasserre Hierarchy in Quantum Approximation Algorithms", url: "https://arxiv.org/abs/2105.05698", publisher: "arXiv (O. Parekh, K. Thompson); DOI 10.4230/LIPIcs.ICALP.2021.102", note: "Opened 24 December 2026. Abstract page: first use of the level-2 quantum Lasserre hierarchy in an approximation algorithm for Quantum Max Cut, modest improvement on the best factor (no number in the abstract), and physically motivated constraints that level 2 satisfies; submitted 12 May 2021." },
    { title: "An Optimal Product-State Approximation for 2-Local Quantum Hamiltonians with Positive Terms", url: "https://arxiv.org/abs/2206.08342", publisher: "arXiv (O. Parekh, K. Thompson)", note: "Opened 24 December 2026. Abstract page: a classical 1/2-approximation for QMC by product states described as unconditionally optimal, the 1/2 gap examples, the nonlinear monogamy-of-entanglement inequality on a triangle from level 2 of the hierarchy, and the extension to positive 2-local Hamiltonians; submitted 17 June 2022." },
    { title: "Unique Games hardness of Quantum Max-Cut, and a conjectured vector-valued Borell’s inequality", url: "https://arxiv.org/abs/2111.01254", publisher: "arXiv (Y. Hwang, J. Neeman, O. Parekh, K. Thompson, J. Wright)", note: "Opened 24 December 2026. Abstract page: the vector-valued Borell conjecture and its proof for n = k only, and under it the 0.498 integrality gap of the basic SDP and unique-games hardness beyond 0.956 for both the best product state and the entangled optimum; submitted 1 November 2021, v3 28 September 2022." },
    { title: "An Improved Approximation Algorithm for Quantum Max-Cut", url: "https://arxiv.org/abs/2209.02589", publisher: "arXiv (R. King); DOI 10.22331/q-2023-11-09-1180", note: "Opened 24 December 2026. Abstract page: SDP-guided variational circuit applied to a product state, ratio 0.582 on triangle-free graphs, prior results quoted as 0.531 (Anshu, Gosset, Morenz) and 0.533 (Parekh, Thompson), and a 1/√2 approximation for the EPR Hamiltonian; submitted 6 September 2022, v3 7 November 2023." },
    { title: "An improved Quantum Max Cut approximation via matching", url: "https://arxiv.org/abs/2401.03616", publisher: "arXiv (E. Lee, O. Parekh)", note: "Opened 24 December 2026. Abstract page: ratio 0.595 from a maximum-weight matching, output a product of at most two-qubit states, and prior results quoted as 0.562 (Lee 2022) and 0.582 on triangle-free graphs (King 2023); v1 8 January 2024." },
    { title: "Improved Algorithms for Quantum MaxCut via Partially Entangled Matchings", url: "https://drops.dagstuhl.de/storage/00lipics/lipics-vol351-esa2025/html/LIPIcs.ESA.2025.101/LIPIcs.ESA.2025.101.html", publisher: "LIPIcs, ESA 2025 (A. Apte, E. Lee, K. Marwaha, O. Parekh, J. Sud)", note: "Opened 24 December 2026. HTML full text (first 100,000 characters): the edge term ½(I − XX − YY − ZZ) = 2|ψ⁻⟩⟨ψ⁻|, the 0.611 guarantee (0.610 without the strengthened bound), the prior 0.603 result it cites, (1 + √5)/4 for the EPR Hamiltonian, and the QMA-hardness statement; published 1 October 2025." },
    { title: "A Quantum Approximate Optimization Algorithm for Local Hamiltonian Problems", url: "https://arxiv.org/pdf/2412.09221", publisher: "arXiv PDF (I. Kannan, R. King, L. Zhou)", note: "Opened 24 December 2026. Full text (first 100,000 characters): the Hamiltonian QAOA with the symmetry-breaking driver Σ sᵥXᵥ, the total-spin trapping argument, ring results (−1.3717 at p = 5 against about −1.386 and −1.3090), exact 4- and 6-site rings at p = 4 and 7, the depth-O(N) conjecture, and the absence of hardware runs." },
    { title: "Improved Approximation Algorithms for Maximum Cut and Satisfiability Problems Using Semidefinite Programming", url: "https://math.mit.edu/~goemans/PAPERS/maxcut-jacm.pdf", publisher: "Journal of the ACM 42(6), 1115–1145, 1995 (M. X. Goemans, D. P. Williamson), author copy", note: "Opened 24 December 2026. Full text: the vector relaxation Σ wᵢⱼ(1 − vᵢ·vⱼ)/2, random-hyperplane rounding with expected edge value arccos(vᵢ·vⱼ)/π, and the constant 0.87856 defined as the minimum of 2θ/(π(1 − cos θ)), attained at θ ≈ 2.331122 (both recomputed for this page)." },
  ],
};
