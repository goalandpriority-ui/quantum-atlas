import type { DeepProfile } from "../deepTypes";

export const breuckmannEberhardtQldpcReview2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The map in one table: every family the review compares",
      body: [
        "Breuckmann and Eberhardt’s Table I lists the best proven scaling of the number of logical qubits k and the distance d for each family of qLDPC codes known in 2021, with n the number of physical qubits. The table below gives those rows in the review’s own terms, as read for this page from the full text on arXiv, with one extra column saying in plain words what each row means.",
        "Two features stand out. First, rate and distance trade against each other along the whole table: the codes with constant rate (k growing in proportion to n) are the ones with the weakest distance, and the codes with the best distance in 2021 store far fewer logical qubits. Second, the rows that beat √n by more than a logarithmic factor all date from 2020 and all come from twisted products, which is why the article spends its longest section on them.",
      ],
      table: {
        caption: "Best proven parameters of qLDPC families as listed in Table I of Breuckmann and Eberhardt (2021), read from the arXiv full text on 30 December 2026. The last column is this page’s gloss.",
        headers: ["Family (review section)", "Logical qubits k", "Distance d", "What it means"],
        rows: [
          ["2D hyperbolic surface codes (III A)", "Θ(n)", "Θ(log n)", "Constant rate, but distance grows very slowly"],
          ["4D hyperbolic codes, Guth–Lubotzky (III A)", "Θ(n)", "Ω(n^(1/10))", "Constant rate and a small power of n"],
          ["Freedman–Meyer–Luo (III B)", "2", "about √n times √(log n)", "Record distance for about 20 years, only two logical qubits"],
          ["Hypergraph product of good classical codes (IV A)", "Θ(n)", "Θ(√n)", "Constant rate at the square-root barrier"],
          ["Fiber bundle codes (IV B)", "Θ(n^(3/5)/polylog n)", "Ω(n^(3/5)/polylog n)", "First to pass √n by a power, 2020"],
          ["Lifted product codes (IV C)", "Θ(n^α log n)", "Ω(n^(1−α/2) log n)", "A dial between more logical qubits and more distance, 0 ≤ α < 1"],
          ["Balanced product codes (IV D)", "Θ(n^(4/5))", "Ω(n^(3/5))", "The authors’ own 2020 construction"],
        ],
      },
      after: [
        "The lifted product row is easiest to grasp with numbers. With α = 0 the distance exponent is 1 − 0 = 1, almost linear, and k grows only like log n. With α = 1/2 the distance exponent is 3/4 and k grows like √n times log n. No row reaches k and d both proportional to n, and the review names that combination, good qLDPC codes, as the major open problem of the area.",
      ],
    },
    {
      heading: "Counting a hyperbolic code from its tiling: the heptagon example",
      body: [
        "The review’s Figure 4 shows a genus-3 surface (a closed surface with three handles) tiled by heptagons, three at every corner, and gives the code parameters n = 84, k = 6, d_X = 4 and d_Z = 8. The figure prints the result. This page works the counts out from scratch, because they show in a few lines why curved surfaces give constant rate while flat ones do not.",
        "Place one qubit on every edge of the tiling, one X-type check on every vertex (acting on the three edges that meet there) and one Z-type check on every face (acting on the seven edges around it). The only inputs are the Euler characteristic χ = V − E + F = 2 − 2g of a genus-g surface and two counting facts about the tiling.",
      ],
      bullets: [
        "Step 1. Genus 3 gives χ = 2 − 6 = −4.",
        "Step 2. Each face has 7 edges and each edge borders 2 faces, so 7F = 2E. Each vertex has 3 edges and each edge has 2 ends, so 3V = 2E.",
        "Step 3. Substitute: 2E/3 − E + 2E/7 = −4. The left side equals −E/21, so E = 84. Then V = 56 and F = 24.",
        "Step 4. The product of all 56 vertex checks is the identity, which is one dependency, and the same holds for the 24 face checks, leaving 55 + 23 = 78 independent checks.",
        "Step 5. k = n − 78 = 84 − 78 = 6, which equals 2g, the number of independent non-contractible loops on a three-handled surface. The review’s general formula k = (1 − 2/r − 2/s)n + 2 gives (1/21)·84 + 2 = 4 + 2 = 6 for heptagons (r = 7) meeting three at a vertex (s = 3).",
      ],
      table: {
        caption: "Six logical qubits at distance at least 4: the review’s heptagon code next to six separate rotated surface-code patches of distance 4. Counts assume one ancilla per check; computed for this page and checked in Python on 30 December 2026.",
        headers: ["Layout", "Data qubits", "Check qubits", "Total", "Smallest distance"],
        rows: [
          ["Heptagon tiling, genus 3 (review Figure 4)", "84", "56 + 24 = 80", "164", "4 (d_X = 4, d_Z = 8)"],
          ["Six rotated surface patches, d = 4", "6 × 16 = 96", "6 × 15 = 90", "186", "4"],
          ["Saving of the hyperbolic layout", "12.5 percent", "about 11 percent", "about 12 percent", "same"],
        ],
      },
      after: [
        "The saving at this size is modest. The interest is in what happens as the surface grows. The rate formula says the fraction of logical qubits tends to 1 − 2/r − 2/s, which is 1/21 for heptagons meeting three at a corner, 1/10 for pentagons meeting four at a corner, and 1/5 for pentagons meeting five at a corner, so k keeps rising in proportion to n. A flat torus has χ = 0 and a fixed k = 2 however large it is. The price, as Table I records, is a distance that grows only like log n, and tilings of a given type exist only at particular sizes."
      ],
    },
    {
      heading: "Worked example: folding a toric code by a symmetry",
      body: [
        "The idea that broke the √n barrier in 2020 is easiest to see on the smallest example in the review, its Figure 8. Start with a toric code on a 3 by 6 grid with wrap-around edges: 18 vertices, 36 edges (qubits) and 18 square faces. It is a [[36, 2, 3]] code. Now let the cyclic group Z₃ act on it: rotate the 3-cycle by one step and the 6-cycle by two steps at the same time, a 120 degree turn on each. The balanced product glues together every three vertices, edges and faces that this action maps onto each other.",
        "Traced step by step for this page: every orbit of the action has exactly three elements, so the quotient has 18/3 = 6 vertices, 36/3 = 12 qubits and 18/3 = 6 faces. Each check still touches 4 qubits and each qubit still sits in 2 X-checks and 2 Z-checks, so the code stays LDPC with the same weights. The X-check matrix and the Z-check matrix each have rank 5 over the integers mod 2, so k = 12 − 5 − 5 = 2: both logical qubits survive. A brute-force search over all supports finds no logical operator of weight 1 or 2 and finds weight-3 ones, so d = 3. The result is the [[12, 2, 3]] code that the review calls a 3 × 2 twisted toric code.",
        "So the fold keeps k and d and divides n by 3. On the figure of merit kd²/n, which the next section uses, the toric code scores 2·9/36 = 0.5 and the folded code 2·9/12 = 1.5. The 2020 constructions apply the same move to large expander graphs and large groups, where the fold removes far more redundancy while the distance falls more slowly than n, which is how the distance exponent climbs above 1/2.",
      ],
      code: {
        caption: "Rebuilding the review’s Figure 8 code and measuring it. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import itertools, numpy as np",
          "def rank2(M):",
          "    M = M.copy() % 2; r = 0",
          "    for c in range(M.shape[1]):",
          "        p = [i for i in range(r, len(M)) if M[i, c]]",
          "        if not p: continue",
          "        M[[r, p[0]]] = M[[p[0], r]]",
          "        for i in range(len(M)):",
          "            if i != r and M[i, c]: M[i] ^= M[r]",
          "        r += 1",
          "    return r",
          "cv = lambda a, b: (b - 2 * a) % 6          # Z3 orbit of (a,b) in the 3x6 torus",
          "E = [(t, b) for t in 'hv' for b in range(6)]; ix = {e: j for j, e in enumerate(E)}",
          "HX = np.zeros((6, 12), np.uint8); HZ = np.zeros((6, 12), np.uint8)",
          "for t, b in E:",
          "    for x, y in ([(0, b), (1, b)] if t == 'h' else [(0, b), (0, b + 1)]): HX[cv(x, y), ix[(t, b)]] ^= 1",
          "for b in range(6):",
          "    for t, x, y in [('h', 0, b), ('h', 0, b + 1), ('v', 0, b), ('v', 1, b)]: HZ[b, ix[(t, cv(x, y))]] ^= 1",
          "k = 12 - rank2(HX) - rank2(HZ)",
          "logical = lambda v, A, B: not (A @ v % 2).any() and rank2(np.vstack([B, v])) > rank2(B)",
          "d = min(w for w in range(1, 13) for s in itertools.combinations(range(12), w)",
          "        if logical(np.isin(range(12), s).astype(np.uint8), HX, HZ))",
          "print('CSS condition holds:', not (HX @ HZ.T % 2).any(), '| check weights', sorted({int(w) for w in HX.sum(1)}), sorted({int(w) for w in HZ.sum(1)}))",
          "print(f'[[n, k, dZ-type]] = [[12, {k}, {d}]]')",
        ],
      },
      after: [
        "Output of the run: “CSS condition holds: True | check weights [4] [4]” and then “[[n, k, dZ-type]] = [[12, 2, 3]]”. The listing prints the Z-type distance; the fuller check script for this page computes both types and gets 3 for each, and confirms that the original torus is [[36, 2, 3]] with check-matrix ranks 17 and 17.",
      ],
    },
    {
      heading: "Why flat chips cap the surface code, in numbers",
      body: [
        "Section III D of the review collects the bounds that limit codes built from local geometry. The central one is Bravyi, Poulin and Terhal’s: for a stabilizer code whose checks are local on a D-dimensional Euclidean lattice, k·d^α = O(n) with α = 2/(D − 1). Their 2009 abstract states the two-dimensional case, kd² = O(n), and says the hidden constant depends only on the size of the checks and the dimension of each particle. In three dimensions α = 1, so the bound loosens to kd = O(n).",
        "The quantity kd²/n is therefore a useful single number for a code. For any family of 2D-local codes it stays bounded as the codes grow. The table computes it for every finite code that appears on this page. A single finite code cannot violate an asymptotic bound, so the table shows tendencies, not proofs; what it shows is that the codes with long-range connections sit an order of magnitude above the planar ones.",
      ],
      table: {
        caption: "kd²/n and rate k/n for the finite codes on this page, computed for this page and checked in Python on 30 December 2026. Parameters come from the sources named in the first column.",
        headers: ["Code (source of parameters)", "[[n, k, d]]", "Rate k/n", "kd²/n", "Planar layout?"],
        rows: [
          ["Rotated surface code, d = 5 (standard layout)", "[[25, 1, 5]]", "0.040", "1.00", "Yes"],
          ["3 × 6 toric code (review Figure 8 input)", "[[36, 2, 3]]", "0.056", "0.50", "On a torus"],
          ["Twisted toric code (review Figure 8)", "[[12, 2, 3]]", "0.167", "1.50", "No"],
          ["Heptagon code, genus 3 (review Figure 4), d = min(4, 8)", "[[84, 6, 4]]", "0.071", "1.14", "Curved surface"],
          ["Bivariate bicycle code (Wang et al., 2025)", "[[18, 4, 4]]", "0.222", "3.56", "No, long-range couplers"],
          ["Hypergraph product of two [15, 11, 3] Hamming codes (this page)", "[[241, 121, 3]]", "0.502", "4.52", "No"],
          ["Gross code (Yoder et al., 2025)", "[[144, 12, 12]]", "0.083", "12.0", "No, two planar layers"],
          ["Two-gross code (Yoder et al., 2025)", "[[288, 12, 18]]", "0.042", "13.5", "No"],
        ],
      },
      after: [
        "The Hamming row is a fresh example for this page, chosen so as not to repeat the [7, 4, 3] example in the site’s qLDPC lesson. Feeding the [15, 11, 3] Hamming code, with its full-rank 4 × 15 check matrix, into the review’s hypergraph product formula [[n₁n₂ + r₁r₂, k₁k₂, min(d₁, d₂)]] gives [[15·15 + 4·4, 11·11, 3]] = [[241, 121, 3]]. The check script built both 241-column check matrices, confirmed k = 121 from their ranks, found no logical operator of weight 1 or 2, and exhibited one of weight 3. Storing the same 121 logical qubits at distance 3 in separate rotated surface patches would take 121 × 9 = 1,089 data qubits. The catch is that the Hamming code is not sparse in the limit: its checks here touch 9 to 12 qubits, and a true LDPC family needs classical codes whose check weights stay fixed as they grow.",
        "As an illustration with constants set to 1 and logarithms dropped, the distance scalings √n and n^(3/5) give about 32 and 63 at n = 1,000, and 1,000 and 3,981 at n = 1,000,000. The gap only becomes large at sizes far beyond any chip of 2025.",
      ],
    },
    {
      heading: "The eleven labelled problems, and where each stood by December 2026",
      body: [
        "The review does not close with a single list. It places a labelled open problem at the end of the section it belongs to, eleven in all, and states the existence of good codes separately in Section II A. The table gathers them in order. The status column reports only what the sources opened for this page say; where they say nothing, the column says so, which is not the same as saying the problem is still open.",
      ],
      table: {
        caption: "Open problems in Breuckmann and Eberhardt (2021), counted for this page from the arXiv full text, with status from the sources opened on 30 December 2026.",
        headers: ["Section", "Question in the review (paraphrased)", "Status in the sources opened for this page"],
        rows: [
          ["II A", "Do good qLDPC codes, with constant rate and linear distance, exist?", "Yes: Panteleev and Kalachev, preprint 5 November 2021; Leverrier and Zémor’s quantum Tanner codes, 2022, with a linear-distance theorem"],
          ["III C", "What is the asymptotic distance of Haah’s cubic code?", "Not addressed by these sources"],
          ["III D", "Can the locality bounds be extended to non-Euclidean lattices in higher dimensions?", "Not addressed by these sources"],
          ["IV E", "Can balanced products of Cayley-graph expander codes give good codes?", "A related route worked: Panteleev and Kalachev used lifted products over non-abelian groups; Leverrier and Zémor used a left-right Cayley complex"],
          ["IV F", "What are the distance and performance of quantum XYZ product codes?", "Not addressed by these sources"],
          ["V A", "Are iterated products of random codes good, with arbitrarily low check weight?", "Not addressed by these sources"],
          ["V B", "Can Bravyi–Bacon–Shor codes be extended to the new products?", "Not addressed by these sources"],
          ["V C", "Can the subsystem codes of Bacon and colleagues be decoded efficiently?", "Not addressed by these sources"],
          ["V D", "Can non-stabilizer and approximate codes give competitive fault tolerance?", "Not addressed by these sources"],
          ["VI A", "Which qLDPC codes can serve in Gottesman’s constant-overhead theorem?", "Partly answered inside the review via Fawzi, Grospellier and Leverrier; Xu and colleagues (2023) propose a constant-overhead scheme on atom arrays"],
          ["VI C", "Is there a systematic way to turn classical decoders into decoders for product codes?", "Vasic and colleagues (2025) still list decoding of finite-length codes under hardware constraints as a main challenge"],
          ["VI D", "Are there good syndrome-measurement schedules for these codes?", "For one small family, yes: Bravyi and colleagues (2024) give depth-7 CNOT circuits for bivariate bicycle codes"],
        ],
      },
      after: [
        "The first row was settled 11 days after the review’s final arXiv version, and along the line the authors had pointed to in Section IV E: non-abelian twists.",
        "Two remarks in Section VI D are not labelled as problems but turned out to matter. The authors say they do not know the minimum number of pages needed to draw these Tanner graphs as book embeddings, a layout in which a non-planar graph is split into planar pieces fanned around a spine, and they note that some expander families need only three pages. IBM’s 2024 memory answers a version of this for one family: its degree-six connection graph splits into two edge-disjoint planar subgraphs, which is what makes a two-layer chip plausible.",
      ],
    },
    {
      heading: "From scaling laws to devices: the 2023 to 2025 numbers",
      body: [
        "The review gives no qubit counts, so the qubit counts readers now attach to qLDPC codes all come from later work. The table collects the headline numbers from four papers opened for this page. All are the authors’ reported values; the two IBM rows and the atom-array row are simulations and estimates, and the Zhejiang row is an experiment.",
      ],
      table: {
        caption: "qLDPC follow-ups with numbers, as reported by their authors (abstracts and full texts opened on 30 December 2026). Ratios in the last column are computed for this page.",
        headers: ["Year, group", "Code and setting", "Reported numbers", "Ratio computed for this page"],
        rows: [
          ["2024 (preprint 2023), Bravyi and colleagues", "Bivariate bicycle memory, circuit-noise simulation", "Threshold about 0.8 percent; 12 logical qubits on 288 physical qubits for nearly a million cycles at 0.1 percent error; the surface code would need nearly 3,000", "3,000/288 ≈ 10.4 times fewer qubits (authors’ estimate)"],
          ["2023, Xu and colleagues", "qLDPC codes on reconfigurable neutral-atom arrays, simulation", "At 10⁻³ error, better than the surface code from several hundred physical qubits; over ten times saving with fewer than 3,000 physical qubits", "Not computed; the authors give the ratio"],
          ["2025, Wang and colleagues, Zhejiang University", "[[18, 4, 4]] bivariate bicycle and [[18, 6, 3]] codes on the 32-qubit Kunlun processor", "32 and 30 qubits used; logical error 8.91 and 7.77 percent per logical qubit per cycle, above the physical error rate; four distance-4 surface patches would need 124 qubits", "124/32 ≈ 3.9"],
          ["2025, Yoder and colleagues, IBM Quantum (Tour de gross)", "Modular architecture from [[144, 12, 12]] gross code modules", "288 qubits per code module plus 90 for its logical processing unit; random circuits on 5,000 qubits at 10⁻³: 121 logical qubits against 45 for the surface code", "121/45 ≈ 2.7; 288/12 = 24 qubits per logical qubit in a module"],
        ],
      },
      after: [
        "Read the rows with their caveats. The 10-fold figure in the first row is for memory alone, under the authors’ circuit noise model. The Zhejiang device did not reach break-even, and its authors’ simulations suggest physical errors would need to fall by about half before larger codes help. The Tour de gross comparison includes T factories and compilation, which is why its advantage at 5,000 qubits (2.7 times at 10⁻³ and, in the same comparison, 110 against 21 logical qubits or about 5.2 times at 10⁻⁴) is smaller than the bare-memory figure.",
        "None of these codes belongs to the asymptotically good families: k stays at 12 for both the gross and the two-gross code while n doubles.",
      ],
    },
    {
      heading: "Gates and decoders: the thinnest parts of the 2021 map",
      body: [
        "The review is candid that storing qubits was better understood than computing with them. Section VI B on logical operations is short. It reports Burton and Browne’s result that hypergraph product codes admit no logical gate outside the Clifford group implemented by a depth-one circuit, which rules out the simplest transversal route to a universal gate set. It mentions code deformation as a way to get CNOT gates on hyperbolic surface codes and Clifford gates on hypergraph product codes. It does not discuss lattice surgery or magic-state injection into qLDPC blocks; those arrived in later work, including the T-injection instructions and logical processing units of IBM’s 2025 architecture.",
        "Section VI C names the decoders known in 2021: belief propagation; belief propagation combined with a renormalization decoder (Duclos-Cianci and Poulin) or with ordered statistics decoding (Panteleev and Kalachev); the small-set-flip decoder; union-find; and a look-up decoder for a small code (Delfosse and Hastings). It also notes that optimal decoding is #P-complete in general, so practical decoders are approximations. The section compares no thresholds, and the introduction explains why: published thresholds rest on different noise models.",
        "Four years on, Vasic and colleagues’ 2025 tutorial still names the design and decoding of finite-length codes that respect hardware connectivity, native gates and realistic noise as the main open challenge.",
      ],
    },
    {
      heading: "What the review is sometimes credited with, checked against its text",
      body: [
        "Because the review is the usual entry point to qLDPC codes, it is easy to credit it with results that came later. Four such attributions are worth checking against the text.",
      ],
      bullets: [
        "It does not prove that good qLDPC codes exist. It names that question as the major open problem; the proof came 11 days after its last arXiv version, from Panteleev and Kalachev.",
        "It does not say qLDPC codes beat the surface code on threshold. The authors explicitly avoid comparing thresholds across codes. The 0.8 percent threshold for bivariate bicycle codes comes from Bravyi and colleagues’ 2024 study.",
        "It does not estimate how many qubits a qLDPC computer needs. Its overhead section is about scaling and Gottesman’s theorem, and it says the size at which constant overhead pays off had not been worked out. The 288 against nearly 3,000 comparison is from the 2024 study.",
        "It does not recommend a hardware platform. It says it is not settled which qubit architecture will succeed, and lists book embeddings, modular photonic links and qubits sharing a cavity mode as options.",
      ],
      after: [
        "One claim it does make is easy to understate: geometric locality is a hard limit. No design on a flat, nearest-neighbour chip beats kd² = O(n), so every proposal in the previous section pays for its savings with long-range couplers, atom movement or links between modules."
      ],
    },
  ],
  refs: [
    { title: "Quantum Low-Density Parity-Check Codes (arXiv:2103.06309)", url: "https://arxiv.org/abs/2103.06309", publisher: "arXiv; published in PRX Quantum 2, 040101 (2021)", note: "Opened 30 December 2026. Checked the title, both authors, the submission dates (v1 10 March 2021, v2 25 October 2021), the DOI 10.1103/PRXQuantum.2.040101 and the abstract. Also opened the full text at arxiv.org/pdf/2103.06309 and checked the section list, Table I, Figure 4 (n = 84, k = 6, d_X = 4, d_Z = 8), Figure 8 ([[12, 2, 3]] from a 3 × 6 torus over Z₃), the hyperbolic rate formula, the Bravyi–Poulin–Terhal bound as stated, the eleven labelled open problems, the decoders in Section VI C, the gate results in Section VI B and the hardware remarks in Section VI D." },
    { title: "Tradeoffs for reliable quantum information storage in 2D systems", url: "https://arxiv.org/abs/0909.5200", publisher: "arXiv; Physical Review Letters 104, 050503", note: "Opened 30 December 2026. Checked the authors (Bravyi, Poulin, Terhal), the 28 September 2009 submission date, the DOI 10.1103/PhysRevLett.104.050503 and the abstract’s bound kd² = O(n) with a constant depending only on check size and particle dimension." },
    { title: "Quantum LDPC codes with positive rate and minimum distance proportional to n^(1/2)", url: "https://arxiv.org/abs/0903.0566", publisher: "arXiv; IEEE Transactions on Information Theory", note: "Opened 30 December 2026. Checked the authors (Tillich, Zémor), the 2009 submission and 2013 revision dates, the DOI 10.1109/TIT.2013.2292061, and the abstract’s claim of fixed non-zero rate with distance proportional to √n." },
    { title: "Fault-Tolerant Quantum Computation with Constant Overhead", url: "https://arxiv.org/abs/1310.2984", publisher: "arXiv", note: "Opened 30 December 2026. Checked the author (Gottesman), the submission date of 10 October 2013 and the v3 date of 22 July 2014, and the abstract’s claim that the ratio of physical to logical qubits can stay constant using qLDPC codes." },
    { title: "Fiber Bundle Codes: Breaking the N^(1/2) polylog(N) Barrier for Quantum LDPC Codes", url: "https://arxiv.org/abs/2009.03921", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors (Hastings, Haah, O’Donnell), the 8 September 2020 submission date, and the abstract’s distance Ω(N^(3/5)/polylog N) and its description as the first family past N^(1/2) polylog N." },
    { title: "Asymptotically Good Quantum and Locally Testable Classical LDPC Codes", url: "https://arxiv.org/abs/2111.03654", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors (Panteleev, Kalachev), the submission date of 5 November 2021 and the abstract’s claim of asymptotically good qLDPC codes from lifted products over non-abelian groups, presented as a proof of the qLDPC conjecture." },
    { title: "Quantum Tanner codes", url: "https://arxiv.org/abs/2202.13641", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors (Leverrier, Zémor), the 28 February 2022 submission date, and the abstract’s description of a simplified variant of Panteleev and Kalachev’s codes on the left-right Cayley complex, with a theorem that the minimum distance grows linearly." },
    { title: "High-threshold and low-overhead fault-tolerant quantum memory", url: "https://arxiv.org/abs/2308.07915", publisher: "arXiv; journal DOI 10.1038/s41586-024-07107-7", note: "Opened 30 December 2026. Checked the six authors (Bravyi, Cross, Gambetta, Maslov, Rall, Yoder), the dates (15 August 2023, v2 21 February 2024), and the abstract’s numbers: threshold 0.8 percent, depth-7 syndrome circuits, degree-6 connectivity split into two edge-disjoint planar subgraphs, 12 logical qubits on 288 physical qubits for nearly a million cycles at 0.1 percent error, and nearly 3,000 for the surface code." },
    { title: "Constant-Overhead Fault-Tolerant Quantum Computation with Reconfigurable Atom Arrays", url: "https://arxiv.org/abs/2308.08648", publisher: "arXiv", note: "Opened 30 December 2026. Checked the first authors (Xu, Bonilla Ataides, Pattison and seven others), the 16 August 2023 date, and the abstract’s numbers: physical error 10⁻³, outperforming the surface code from several hundred qubits, and over ten times saving with fewer than 3,000 physical qubits." },
    { title: "Demonstration of low-overhead quantum error correction codes", url: "https://arxiv.org/pdf/2505.09684", publisher: "arXiv", note: "Opened 30 December 2026. Read the full text and checked the Zhejiang University-led team (42 authors), the [[18, 4, 4]] and [[18, 6, 3]] codes on the 32-qubit Kunlun processor with long-range couplers, the qubit counts 18 + 14 and 18 + 12, logical error rates of 8.91 and 7.77 percent per logical qubit per cycle, the statement that break-even was not reached, and the 124-qubit surface-code comparison." },
    { title: "Tour de gross: A modular quantum computer based on bivariate bicycle codes", url: "https://arxiv.org/pdf/2506.03094", publisher: "arXiv (IBM Quantum)", note: "Opened 30 December 2026. Read the full text and checked the eight IBM Quantum authors, the 3 June 2025 date, the [[144, 12, 12]] and [[288, 12, 18]] modules, the module sizes (288 and 90 qubits for the gross code and its logical processing unit), the T-injection instructions, and the random-circuit comparison at 5,000 qubits (121 against 45 logical qubits at 10⁻³, 110 against 21 at 10⁻⁴). These are IBM’s estimates." },
    { title: "Quantum Low-Density Parity-Check Codes (tutorial)", url: "https://arxiv.org/abs/2510.14090v1", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors (Vasic, Savin, Pacenti, Borah, Raveendran), the 15 October 2025 date, the audience (information theorists) and the abstract’s statement that building and decoding finite-length codes that fit real hardware remains difficult." },
  ],
};
