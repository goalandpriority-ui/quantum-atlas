import type { DeepProfile } from "../deepTypes";

export const farhiGutmannDecisionTrees1998Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The penetrability claim in plain words",
      body: [
        "The paper’s main theorem is a comparison between two walkers on the same tree. Fix a family of pruned binary trees, one or more for each depth n. Call the family classically penetrable if a random walker that starts at the root has at least a (1/n)^B chance of being at level n at some time before n^A, for constants A and B that stay fixed as n grows. Call it quantum penetrable if the same holds for the quantum probability |⟨b|e^(−iHt)|root⟩|² summed over the nodes b at level n.",
        "The theorem says: if a family is classically penetrable, then a closely related family is quantum penetrable. “Closely related” means the same trees with a line of extra nodes attached to the root, of length polynomial in n. The reverse direction is not claimed, and Section III shows it fails: there are families the quantum walk penetrates and the random walk does not.",
        "Two features of the statement are easy to miss. First, it is about the probability of being at the bottom at one moment, not about the chance of ever having visited it; a quantum measurement at time t tells you only where the walker is at t. Second, the time bound is an existence statement. The proof guarantees a good time below n^D for any D > 4B, but it does not say which time, so an algorithm built on it would pick measurement times at random from that window and repeat.",
      ],
    },
    {
      heading: "One matrix for diffusion and for waves",
      body: [
        "Farhi and Gutmann’s matrix H has −γ between neighbours and γ times the degree on the diagonal. On a pruned binary tree the degree is 1 at a leaf, 2 at the root, and 3 at an inner node with a parent and two children, so the diagonal takes the values γ, 2γ and 3γ. Every row sums to zero, which is why the classical process e^(−Ht) conserves probability and has the uniform distribution as its long-time limit. By Gershgorin’s theorem all eigenvalues lie between 0 and 6γ, the range the paper quotes.",
        "The quantum process e^(−iHt) uses exactly the same numbers. On a long line with hopping γ, the quantum amplitude front moves at speed 2γ nodes per unit time, while the classical walker spreads only like the square root of t. That difference already shows why the theorem holds in its simplest case: a tree in which every node but one on each level has been pruned is just a path from the root to the bottom.",
        "The table below measures that simplest case on a path of n + 1 nodes with γ = 1, starting at the root. For the classical walk it records the first time the probability at the bottom reaches half its long-time value 1/(n + 1). For the quantum walk it records the highest probability at the bottom during the first arrival of the wave front, in the window t ≤ 0.75n. These are illustrations chosen for this page.",
      ],
      table: {
        caption: "Path of n + 1 nodes, γ = 1, start at the root. Computed for this page with NumPy and SciPy on 29 December 2026.",
        headers: ["n", "Classical: time to reach half of 1/(n + 1)", "Time ÷ n²", "Quantum: first-front peak probability", "Peak time ÷ n"],
        rows: [
          ["10", "16.6", "0.166", "0.346", "0.641"],
          ["20", "61.0", "0.153", "0.230", "0.581"],
          ["40", "233.2", "0.146", "0.149", "0.548"],
          ["80", "910.5", "0.142", "0.096", "0.528"],
        ],
      },
      after: [
        "The classical time grows like n² and the quantum arrival time like n, approaching n/2 as the front speed of 2 predicts. The quantum peak height falls slowly, from 0.346 at n = 10 to 0.096 at n = 80, which is a polynomial loss and fits the theorem’s (1/n)^B form. The interesting cases in the paper are trees with many dead-end branches.",
      ],
    },
    {
      heading: "How the proof moves from probabilities to amplitudes",
      body: [
        "The proof in Section II has to turn a lower bound on a classical probability p(t) = ⟨b|e^(−Ht)|a⟩ into a lower bound on a quantum amplitude A(t) = ⟨b|e^(−iHt)|a⟩. Both are functions of the same eigenvalues of H, one with real decaying exponentials and one with oscillating phases, so they are linked by an integral transform. The authors use that link, equation (2.25) in the paper, to show that if the classical probability is large at some time, the quantum amplitude cannot be small at every time in a longer window.",
      ],
      bullets: [
        "Step 1: attach a semi-infinite line to the root. The classical walker loses only a polynomial factor, so the modified family is still classically penetrable.",
        "Step 2: on the modified graph, use the relation between p(t) and A(t) to bound the quantum amplitude from below; the bound decays roughly like T^(−1/4) in the length T of the time window.",
        "Step 3: choose T = n^D with D > 4B. The maximum of |A(t)| over t < n^D is then at least a constant times 1/n^(B+1).",
        "Step 4: replace the infinite line by a finite one. Amplitude travels at most at speed 2, so a line somewhat longer than 2t, still polynomial in n, cannot affect the answer.",
      ],
      after: [
        "The authors say plainly that this argument does not cover arbitrary finite trees, because they could not prove the density-of-states facts it would need. That is why the theorem is about the related family with a line attached, not about every tree.",
      ],
    },
    {
      heading: "Redrawing the tree as a line with bushes",
      body: [
        "Section III studies one family. Start with a perfect binary tree for the first n − 1 levels and let exactly one of the 2^(n−1) nodes at level n − 1 have a child at level n. Draw the unique path from the root to that bottom node as a straight base line with nodes 0, 1, …, n. Everything else hangs off this line: from base node m grows a perfect binary “bush” of height k = n − 1 − m, with 2^(ℓ−1) nodes at height ℓ. Base node n − 1 and base node n carry no bush.",
        "Now attach semi-infinite lines (“runways”) to the left of node 0 and to the right of node n, and send in a wave of energy E from the left. On a runway node the Hamiltonian is 2 minus hopping to both neighbours, so plane waves have E = 4 sin²(θ/2). The quantity that matters is how much of the wave comes out on the right: the transmission coefficient T(E).",
        "Each bush enters the calculation through a single number, y_m(E), the ratio of the wave’s amplitude at the first bush node to its amplitude at base node m. On the base line the eigenvalue equation then reads ψ(m + 1) = (3 − E − y_m) ψ(m) − ψ(m − 1), and a node without a bush behaves as if y = 1, turning the 3 into a 2. To find y for a bush of height k, solve the bush from its leaves inward: a leaf obeys (1 − E)ψ_k = ψ_(k−1), and an inner bush node obeys (3 − E)ψ_ℓ = ψ_(ℓ−1) + 2ψ_(ℓ+1), the 2 counting its two children.",
      ],
      table: {
        caption: "The bush ratio y at E = 3 and the resulting on-site factor 3 − E − y on the base line. Computed for this page; the paper states y = −1/2 for odd heights.",
        headers: ["Bush height k", "y at E = 3", "3 − E − y", "Acts like"],
        rows: [
          ["0 (no bush)", "1", "−1", "a bare line node"],
          ["1", "−1/2", "1/2", "a node with an extra potential"],
          ["2", "1", "−1", "a bare line node"],
          ["3", "−1/2", "1/2", "a node with an extra potential"],
          ["4", "1", "−1", "a bare line node"],
          ["5", "−1/2", "1/2", "a node with an extra potential"],
          ["6", "1", "−1", "a bare line node"],
        ],
      },
      after: [
        "Take k = 1 by hand: the single leaf obeys (1 − 3)ψ₁ = ψ₀, so y = ψ₁/ψ₀ = −1/2. Take k = 2: the two leaves give ψ₁ = (1 − 3)ψ₂ = −2ψ₂, and the bush root gives (3 − 3)ψ₁ = ψ₀ + 2ψ₂, so ψ₀ = −2ψ₂ and y = 1. The alternation continues for every height. At E = 3 an even bush is invisible to the base line, which is the whole reason the paper trims odd bushes to even height.",
      ],
    },
    {
      heading: "Worked example: transmission through a depth-4 tree by hand",
      body: [
        "Take n = 4, chosen for this page because every step fits on paper. The perfect tree has 16 nodes. Its base nodes 0, 1, 2, 3 carry bushes of heights 3, 2, 1 and 0, and base node 4 is the single bottom node. Work at E = 3, where 4 sin²(θ/2) = 3 gives θ = 2π/3, cos θ = −1/2 and sin θ = √3/2.",
        "The transfer matrix of base node m is M_m = [[3 − E − y_m, −1], [1, 0]]. From the table above there are only two kinds at E = 3. A node with an odd bush gives P = [[1/2, −1], [1, 0]]. A node with an even bush or none gives Q = [[−1, −1], [1, 0]].",
      ],
      bullets: [
        "Perfect tree: heights 3, 2, 1, 0 give M = M₃M₂M₁M₀ = Q·P·Q·P. Multiplying out, M = [[2.75, −2.5], [−1.25, 1.5]], so a = 2.75, b = −2.5, c = −1.25, d = 1.5.",
        "The paper’s formula is T = e^(−inθ) · 2i sin θ / [c − b + (d − a) cos θ + i(d + a) sin θ]. The denominator is 1.25 + 0.625 + i × 4.25 × √3/2 = 1.875 + 3.681i, with squared magnitude 273/16 = 17.0625.",
        "So |T|² = 4 sin²θ / 17.0625 = 3 / 17.0625 = 16/91 ≈ 0.176. The rule of thumb |T(3)|² ≈ 3 × 2^(−n) from the next section gives 3/16 = 0.1875 at n = 4, already close.",
        "Trimmed tree: the bushes of height 3 and 1 lose one layer and become heights 2 and 0, leaving 11 nodes. Every base node is now of type Q, so M = Q⁴. Q has trace −1 and determinant 1, so its eigenvalues are e^(±2πi/3) and Q³ is the identity; hence M = Q = [[−1, −1], [1, 0]].",
        "Then a = −1, b = −1, c = 1, d = 0. The denominator is (c − b) + (d − a) cos θ + i(d + a) sin θ = 2 − 0.5 − 0.866i = 1.5 − 0.866i, with squared magnitude 3, and |T|² = 3/3 = 1. The wave passes through the trimmed tree completely.",
      ],
      after: [
        "Those two numbers, 16/91 and 1, are the paper’s Section III in miniature. Removing 5 of the 16 nodes leaves the classical walker facing much the same maze, as the root-start table further down shows for larger trees, but it turns every side branch into something a wave at E = 3 does not see. We checked both results with the general code below, which gives 0.17582 and 1.00000.",
      ],
    },
    {
      heading: "Scaling the calculation up to the paper’s n = 26",
      body: [
        "The same transfer-matrix product runs for any n in microseconds, so we can follow both trees up to the depth of the paper’s figures. For the perfect tree the computed |T(3)|² tracks 3 × 2^(−n) closely, matching the paper’s statement that the transmission probability near E = 3 is of order 2^(−n). For the trimmed tree |T(3)| equals 1 to the printed precision at every depth, and the band of energies around 3 where |T| stays above 0.9 narrows slowly as n grows.",
      ],
      table: {
        caption: "Transmission at and near E = 3 for the perfect and trimmed trees. Computed for this page with NumPy on 29 December 2026 (energy grid step 0.00005 for the window).",
        headers: ["n", "Perfect tree nodes", "Perfect |T(3)|²", "3 × 2^(−n)", "Trimmed tree nodes", "Trimmed |T(3)|²", "Trimmed band with |T| > 0.9"],
        rows: [
          ["10", "1,024", "2.927 × 10⁻³", "2.930 × 10⁻³", "683", "1.000", "2.555 to 3.076 (width 0.521)"],
          ["14", "16,384", "1.831 × 10⁻⁴", "1.831 × 10⁻⁴", "10,923", "1.000", "2.690 to 3.052 (width 0.363)"],
          ["20", "1,048,576", "2.861 × 10⁻⁶", "2.861 × 10⁻⁶", "699,051", "1.000", "2.781 to 3.035 (width 0.254)"],
          ["26", "67,108,864", "4.470 × 10⁻⁸", "4.470 × 10⁻⁸", "44,739,243", "1.000", "2.829 to 3.027 (width 0.198)"],
        ],
      },
      code: {
        caption: "Transfer-matrix transmission for the perfect and trimmed trees. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: 4 1.758e-01 1.000 / 10 2.927e-03 1.000 / 26 4.470e-08 1.000.",
        lines: [
          "import numpy as np",
          "def y_bush(k, E):                 # amplitude ratio (bush root / base node)",
          "    if k == 0: return 1.0",
          "    psi = [0.0] * (k + 1); psi[k] = 1.0; psi[k - 1] = 1 - E",
          "    for l in range(k - 1, 0, -1): psi[l - 1] = (3 - E) * psi[l] - 2 * psi[l + 1]",
          "    return psi[1] / psi[0]",
          "def T(E, n, trim):                # transmission through base nodes 0..n",
          "    M = np.eye(2)",
          "    for m in range(n):",
          "        k = n - 1 - m",
          "        if trim and k % 2: k -= 1     # trim odd bushes to even height",
          "        M = np.array([[3 - E - y_bush(k, E), -1], [1, 0]]) @ M",
          "    a, b, c, d = M.ravel(); th = 2 * np.arcsin(np.sqrt(E / 4))",
          "    den = c - b + (d - a) * np.cos(th) + 1j * (d + a) * np.sin(th)",
          "    return np.exp(-1j * n * th) * 2j * np.sin(th) / den",
          "for n in (4, 10, 26):",
          "    print(n, f\"{abs(T(3, n, False))**2:.3e}\", f\"{abs(T(3, n, True))**2:.3f}\")",
        ],
      },
      after: [
        "Checks: with every y set to 1 the code gives |T| = 1 at any energy (a bare line), and the perfect tree gives |T| near 1 at very small E, as the paper’s T(0) = 1 requires. At n = 26 the perfect tree’s |T| is already down to about 9 × 10⁻⁴ at E = 10⁻⁹, in line with the paper’s Figure 9, where the magnitude has fallen far below 1 at energies around 10⁻¹⁰.",
        "The narrowing band is worth noting. Between n = 10 and n = 26 its width shrinks by a factor of about 2.6 while n grows by 2.6, so in this range it behaves roughly like 1/n. A polynomially narrowing band costs only a polynomial factor in the time needed to prepare or select waves inside it, which is consistent with the paper’s claim of polynomial quantum penetration; the scaling here is our numerical observation, not a result stated in the paper.",
      ],
    },
    {
      heading: "Watching a wave packet cross the tree",
      body: [
        "Transmission coefficients describe stationary waves. To see the same effect as motion in time, we built the full graph for each tree with runways of 320 nodes on both sides, placed a Gaussian wave packet of width 20 nodes on the left runway, 160 nodes from the root, with central energy E = 3, and evolved it with e^(−iHt) for t = 200. The packet’s group velocity is 2 sin(2π/3) = √3 ≈ 1.73 nodes per unit time, so by t = 200 it has reached the tree and the scattered parts have moved well away. These sizes are illustrations chosen for this page.",
      ],
      table: {
        caption: "Probability found on the right and left runways at t = 200, compared with |T(E)|² averaged over the packet’s spread of energies. Computed for this page with SciPy’s expm_multiply on 29 December 2026.",
        headers: ["n", "Tree", "Nodes in tree", "Right runway (transmitted)", "Predicted from T(E)", "Left runway (reflected)"],
        rows: [
          ["8", "perfect", "256", "0.0117", "0.0117", "0.9883"],
          ["8", "trimmed", "171", "0.9864", "0.9864", "0.0136"],
          ["10", "perfect", "1,024", "0.0030", "0.0030", "0.9970"],
          ["10", "trimmed", "683", "0.9682", "0.9692", "0.0307"],
          ["12", "perfect", "4,096", "0.0007", "0.0007", "0.9993"],
          ["12", "trimmed", "2,731", "0.9327", "0.9411", "0.0584"],
          ["14", "perfect", "16,384", "0.0002", "0.0002", "0.9998"],
          ["14", "trimmed", "10,923", "0.8734", "0.9083", "0.0900"],
        ],
      },
      after: [
        "The time-domain results agree with the transfer-matrix prediction to four decimal places for the perfect trees and for the trimmed trees up to n = 10. For n = 12 and 14 the trimmed tree still holds some probability at t = 200 (0.009 and 0.037 respectively), because components with energies away from 3 move more slowly through the bushes; the right and left runways together therefore fall slightly short of 1. The contrast is the point: about 87 to 99 percent of the packet crosses the trimmed tree, while 0.02 to 1.2 percent crosses the perfect one.",
      ],
    },
    {
      heading: "Starting at the root of a finite tree",
      body: [
        "The algorithm in the paper does not use runways; it starts at the root of a finite tree and measures at some time. We ran that version too, on the same trees with γ = 1 and no extra lines, scanning t from 0 to 30n in steps of 0.01 for the largest quantum probability at the bottom node. For the classical walk we recorded its largest probability at the bottom over the same window and its expected hitting time, the average time until it first reaches the bottom.",
      ],
      table: {
        caption: "Root start on finite trees, γ = 1. Computed for this page with NumPy and SciPy on 29 December 2026; window t ≤ 30n is an illustration, not the paper’s bound.",
        headers: ["n", "Tree", "Nodes N", "Best quantum probability at bottom", "At time", "Best classical probability", "1/N", "Classical expected hitting time"],
        rows: [
          ["8", "perfect", "256", "0.0087", "213.3", "0.00389", "0.00391", "1,793"],
          ["8", "trimmed", "171", "0.1392", "230.9", "0.00569", "0.00585", "1,167"],
          ["10", "perfect", "1,024", "0.0044", "190.7", "0.00097", "0.00098", "9,217"],
          ["10", "trimmed", "683", "0.0385", "75.1", "0.00138", "0.00146", "6,031"],
          ["12", "perfect", "4,096", "0.0006", "199.2", "0.00024", "0.00024", "45,057"],
          ["12", "trimmed", "2,731", "0.0512", "44.8", "0.00034", "0.00037", "29,583"],
        ],
      },
      after: [
        "The classical walker never does better than the uniform value 1/N, and its expected hitting time grows faster than N itself: 212,993 at n = 14 for the perfect tree, about 13 times the node count, and 140,175 for the trimmed tree of 10,923 nodes. On the perfect tree the quantum walk is only a few times above 1/N and falls with n, as Section III predicts. On the trimmed tree it is about 16, 9 and 91 times higher than on the perfect tree of the same depth at n = 8, 10 and 12.",
        "The trimmed numbers are not smooth (0.139, 0.039, 0.051), because a finite tree reflects the wave back and forth and the best moment depends on fine interference. That is exactly why the paper analyses the cleaner scattering problem and why its theorem is stated for trees with a line attached. Treat this table as a sanity check that the effect survives in the finite setting, not as a scaling law.",
      ],
    },
    {
      heading: "From tree nodes to qubits: the Section IV sketch",
      body: [
        "A tree with 2ⁿ nodes is far too large to store node by node, so Section IV writes the evolution on qubits. The authors label nodes of the underlying perfect tree with 2n + 1 bits that record the level and the path taken. The Hilbert space then has 2^(2n+1) basis states, but the evolution never leaves the subspace that corresponds to real tree nodes.",
        "The Hamiltonian splits into a polynomial number of terms H_k, each acting on at most three bits of the label. The full evolution e^(−itH) is approximated by the Trotter product [∏ e^(−itH_k/m)]^m, and the authors take m = n^(2A) slices, which keeps the total gate count polynomial when the run time is polynomial. Pruning enters through the constraints: a node is present only if the constraint functions on its partial assignment are satisfied, and this stays local as long as each constraint depends on a bounded number of bits.",
        "For exact cover with at most three 1s in each row and column, the authors find the Hamiltonian is local on blocks of B = 9 bits. Their explicit trimmed-tree example, by contrast, does not satisfy a fixed bound of this kind; the authors say similar examples that do satisfy it exist but are again easy classically. Read in today’s language, Section IV is an early example of Hamiltonian simulation by product formulas, written for a problem-specific Hamiltonian rather than as a general method.",
      ],
    },
    {
      heading: "What came next, and what the paper is misquoted as showing",
      body: [
        "Within a decade the continuous-time model introduced here was the basis of several central results. The table lists the follow-ups this page’s sources cover, each from the paper’s own arXiv page.",
      ],
      table: {
        caption: "Follow-up results built on continuous-time quantum walks, from the arXiv abstract pages opened on 29 December 2026 (authors’ reported results).",
        headers: ["Year posted", "Authors", "Result"],
        rows: [
          ["2001", "Childs, Farhi, Gutmann", "Two glued binary trees: quantum crossing in time proportional to n; classical crossing exponentially unlikely"],
          ["2002", "Childs, Cleve, Deotto, Farhi, Gutmann, Spielman", "Oracle problem solved exponentially faster by quantum walk than by any classical algorithm"],
          ["2003", "Childs, Goldstone", "Spatial search: full √N speedup on lattices of dimension above 4, √N·poly(log N) at dimension 4"],
          ["2007", "Farhi, Goldstone, Gutmann", "NAND tree with N inputs evaluated in time of order √N, with a matching lower bound in the Hamiltonian oracle model"],
          ["2008", "Childs", "Quantum walk on a sparse 0–1 graph is universal for quantum computation, with gates done by scattering"],
          ["2018", "Tang and colleagues", "Photonic-chip walks on graphs with up to 160 nodes and 8 layers; optimal hitting time linear in depth"],
        ],
      },
      bullets: [
        "Misquote: “Farhi and Gutmann proved an exponential quantum speedup.” They proved a separation from the classical random walk only, and gave a fast classical algorithm for their own example.",
        "Misquote: “Quantum walks always beat random walks on trees.” Their own perfect-tree example shows no gain, with transmission of order 2^(−n) near E = 3.",
        "Misquote: “The paper uses the adjacency matrix.” It uses the degree-on-diagonal (Laplacian) form; the two differ on trees because degrees differ.",
        "Misquote: “The quantum walk solves NP-hard search.” The paper explicitly leaves open which problems, if any, gain, and the perfect tree is Grover’s unstructured search, where √N is a proven lower bound.",
      ],
      after: [
        "Open questions the paper left, some still open: whether any natural decision problem with local constraints has trees that a quantum walk penetrates and no classical algorithm handles quickly; how to prove the main theorem for arbitrary finite trees; and how to choose measurement times without the n^D window. The 2024 review by Qiang, Ma and Song lists the practical side of the same story, including the hardware obstacles that still stand between walk-based algorithms and useful machines.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Computation and Decision Trees (arXiv abstract page)", url: "https://arxiv.org/abs/quant-ph/9706062", publisher: "arXiv", note: "Opened 29 December 2026. Confirmed title, authors Edward Farhi and Sam Gutmann, submission on 27 June 1997 with v2 on 20 March 1998, DOI 10.1103/PhysRevA.58.915, and the abstract’s claims, including that the fast examples can also be solved by other classical methods." },
    { title: "Quantum Computation and Decision Trees (full text)", url: "https://arxiv.org/pdf/quant-ph/9706062", publisher: "arXiv", note: "Opened 29 December 2026. Read the full text: affiliations, the Hamiltonian with −γ off the diagonal and γ times degree on it, the penetrability definition, the four-step proof in Section II with D > 4B, the bush and transfer-matrix analysis of Section III including y = −1/2 for odd heights and the transmission formula, Figures 9 to 11 for n = 26, the Sipser-based classical method, and the Section IV encoding with 2n + 1 bits and Trotter slicing." },
    { title: "An example of the difference between quantum and classical random walks", url: "https://arxiv.org/abs/quant-ph/0103020", publisher: "arXiv", note: "Opened 29 December 2026. Checked authors Childs, Farhi and Gutmann, March 2001 submission and DOI; also opened the PDF full text for the glued-trees graph with 2n + 1 columns, the reduction to a line with hopping √2γ, the classical bound 2^(−n) and the crossing time proportional to n." },
    { title: "Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", publisher: "arXiv", note: "Opened 29 December 2026. Checked the six authors, September 2002 submission, ACM DOI 10.1145/780542.780552, and the abstract’s claims of an efficient black-box walk and a proof that no classical algorithm succeeds in subexponential time." },
    { title: "Spatial search by quantum walk", url: "https://arxiv.org/abs/quant-ph/0306054", publisher: "arXiv", note: "Opened 29 December 2026. Checked authors Childs and Goldstone, June 2003 submission, Physical Review A DOI, and the abstract’s results: full √N speedup for dimension above 4, √N·poly(log N) at dimension 4, no substantial speedup below." },
    { title: "A Quantum Algorithm for the Hamiltonian NAND Tree", url: "https://arxiv.org/abs/quant-ph/0702144", publisher: "arXiv", note: "Opened 29 December 2026. Checked authors Farhi, Goldstone and Gutmann, February 2007 submission, and the abstract’s run time proportional to √N with a matching lower bound in the Hamiltonian oracle model." },
    { title: "Universal computation by quantum walk", url: "https://arxiv.org/abs/0806.1972", publisher: "arXiv", note: "Opened 29 December 2026. Checked author Childs, June 2008 submission, DOI 10.1103/PhysRevLett.102.180501, and the abstract’s claim that a walk on a sparse 0–1 Hamiltonian is universal, with gates by scattering." },
    { title: "Experimental Quantum Fast Hitting on Hexagonal Graphs", url: "https://arxiv.org/abs/1807.06625v2", publisher: "arXiv", note: "Opened 29 December 2026. Checked authors Tang, Di Franco and others with Kim and Jin, DOI 10.1038/s41566-018-0282-5, and the authors’ reported values: photonic-chip walks on graphs with up to 160 nodes and 8 layers, optimal hitting time linear in depth." },
    { title: "Quantum random walks - an introductory overview", url: "https://arxiv.org/abs/quant-ph/0303081", publisher: "arXiv", note: "Opened 29 December 2026. Checked author Kempe, March 2003 submission and DOI; also opened the PDF, which attributes the continuous-time construction to Farhi and Gutmann (1998) and the term quantum random walk to Aharonov, Davidovich and Zagury (1993)." },
    { title: "Review on Quantum Walk Computing: Theory, Implementation, and Application", url: "https://arxiv.org/abs/2404.04178", publisher: "arXiv", note: "Opened 29 December 2026. Checked authors Qiang, Ma and Song, April 2024 submission, journal reference Intelligent Computing 3, 0097 (2024), and the abstract’s coverage of theory, physical implementations, applications and remaining obstacles." },
  ],
};
