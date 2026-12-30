import type { DeepProfile } from "../deepTypes";

export const harriganQaoaNonPlanarGraphs2021Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim, and the yardstick ⟨C⟩/C_min",
      body: [
        "Stated in one sentence, the paper’s finding is this: on a planar superconducting chip, QAOA keeps a size-independent quality on problems whose interaction graph is the chip’s own grid, but loses quality steadily with size on problems that have to be compiled onto the grid with swap gates. The title’s phrase non-planar graph problems refers to the second group, and the experiment is built to put the two groups side by side on the same 23 qubits, with the same gates, calibrated on the same device.",
        "Every result in the paper is expressed through one number, the average measured cost divided by the minimum cost, ⟨C⟩/C_min. The cost is an Ising energy C = Σ w_jk Z_j Z_k with weights in {+1, −1, 0}. There are no single-qubit field terms, so the average of C over all 2ⁿ bit strings is exactly zero: each Z_j Z_k is +1 on half the strings and −1 on the other half. Uniform random guessing therefore scores 0, and a device that returned only optimal strings would score 1. Because C_min is negative, minimising ⟨C⟩ and maximising the ratio are the same goal.",
        "This choice matters when reading the plots. A value of 0.2 does not mean that 20% of shots were optimal; it means the average cost sat one fifth of the way from the random average to the minimum. The metric also hides a factor that grows with problem size for SK instances: C_min for an n-spin SK instance scales roughly like n^(3/2), so the same ratio at larger n represents a larger absolute energy gap.",
      ],
    },
    {
      heading: "Three problem families on one planar chip, and what each costs",
      body: [
        "The table collects, from the paper’s main text and supplementary tables, how each family was defined and what it cost to run. The gate costs come from the paper’s compilation table: a ZZ rotation takes two SYC gates, a swap takes three, and a ZZ rotation merged with a swap also takes three, so in a swap network the interaction comes almost free once the swap is paid for.",
      ],
      table: {
        caption: "The three problem families in Harrigan and coauthors (2021), as reported in the paper (arXiv:2004.04197, full text)",
        headers: ["Family", "Graph and weights", "Sizes run", "Depths", "How it was compiled"],
        rows: [
          ["Hardware Grid", "Sycamore’s own couplings, random ±1 weights", "n = 2 to 23", "p = 1 to 5", "No swaps; eight SYC layers per cost layer"],
          ["3-regular MaxCut", "Random 3-regular graphs, all weights 1", "n = 4 to 22, even only", "p = 1 to 3", "Routed by the t|ket⟩ compiler; depth close to a full swap network, far fewer two-qubit gates"],
          ["Sherrington–Kirkpatrick", "Complete graph, random ±1 weights", "n = 3 to 17", "p = 1 to 3", "Linear swap network; n layers of ZZ-with-swap, 3n SYC layers per cost layer"],
        ],
      },
      after: [
        "Two features of the table carry the whole story. First, the grid family’s cost per layer is fixed: eight SYC layers whatever n is, because the grid’s couplings can be split into a constant number of non-overlapping sets. Second, the SK family’s depth grows linearly with n and its gate count quadratically, because a complete graph has n(n − 1)/2 pairs and a line of qubits can only bring a few of them together at a time. MaxCut on 3-regular graphs sits between the two: only 3n/2 edges, but scattered so that the compiler still needs long-range moves.",
      ],
    },
    {
      heading: "Worked example: a six-spin SK instance solved at p = 1 in closed form",
      body: [
        "To see what the ideal algorithm does on the kind of problem that suffered most on hardware, take a six-spin Sherrington–Kirkpatrick instance. Its 15 weights were drawn at random (±1) for this page with NumPy. Listed by pairs (0,1), (0,2), … , (4,5), they are +1, +1, +1, +1, +1, +1, +1, −1, −1, −1, −1, +1, +1, −1, −1. So spin 0 couples with +1 to everyone; spin 1 has +1 to spins 2 and 3 and −1 to spins 4 and 5; and so on. Checking all 64 strings gives C_min = −7, reached by four strings that form two complementary pairs, 100000 and 011111, and 101100 and 010011. The costs run in odd steps from −7 to +7, and their average is 0.",
        "At p = 1 the state is e^(−iβB) e^(−iγC) applied to the uniform superposition, the same convention as the paper. For an Ising cost with no fields there is a known closed form for each pair term, which we checked against a full state-vector simulation on all 15 pairs (agreement to 10⁻⁹). Writing the products over the four other spins w:",
        "⟨Z_u Z_v⟩ = ½ sin4β · sin(2γ w_uv) · [∏ cos(2γ w_uw) + ∏ cos(2γ w_vw)] + ½ sin²2β · [∏ cos 2γ(w_uw − w_vw) − ∏ cos 2γ(w_uw + w_vw)].",
        "Now trace it step by step for this instance.",
      ],
      bullets: [
        "Step 1. Every weight is ±1, so cos(2γ w) = cos 2γ and w · sin(2γ w) = sin 2γ. The first part of w_uv ⟨Z_u Z_v⟩ is therefore sin4β · sin2γ · cos⁴2γ for every one of the 15 pairs, a total of 15 sin4β sin2γ cos⁴2γ.",
        "Step 2. In the second part, call a third spin w an agreeing spin if w_uw = w_vw. An agreeing spin contributes a factor 1 to the difference product and cos 4γ to the sum product; a disagreeing spin does the opposite. With k agreeing spins out of four, the bracket is c^(4 − k) − c^k, where c = cos 4γ.",
        "Step 3. Counting the 15 pairs: seven have k = 2, so their bracket is zero. Of the other eight, the pairs with weight +1 split two with k = 1 and two with k = 3, and the pairs with weight −1 split the same way. The k = 1 and k = 3 brackets are equal and opposite, so the weighted second part sums to exactly zero for every γ and β. This cancellation is a property of this instance, not of SK in general; averaged over random instances the second part is zero only on average.",
        "Step 4. So ⟨C⟩ = 15 sin4β · sin2γ · cos⁴2γ. The β factor is most negative at β = −π/8, where sin4β = −1. The γ factor f = sin2γ cos⁴2γ peaks where its derivative vanishes, cos²2γ = 4 sin²2γ, that is tan 2γ = 1/2. Then sin 2γ = 1/√5 and cos 2γ = 2/√5.",
        "Step 5. At those angles f = (1/√5)(16/25), and ⟨C⟩ = −15 × 16/(25√5) = −48/(5√5) ≈ −4.2933. The optimal angles are γ* = ½ arctan(½) ≈ 0.2318 and β* = −π/8 ≈ −0.3927. A 121 × 201 grid search over γ in [0, 0.6] and β in [−π/4, π/4], followed by Nelder–Mead refinement, found the same point.",
        "Step 6. The paper’s yardstick is ⟨C⟩/C_min = 4.2933/7 ≈ 0.613. The probability of measuring one of the four optimal strings is 0.2994, against 4/64 = 0.0625 for random guessing, a factor of about 4.8. The state puts 0.3072 on cost −5, 0.2475 on −3, 0.0890 on −1 and only 0.0569 in total on the positive costs.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3: exact p = 1 QAOA on the six-spin instance at γ = ½ arctan(½), β = −π/8; it printed C_min = −7, ⟨C⟩ = −4.2933, ratio = 0.6133, P(ground) = 0.2994",
        lines: [
          "import numpy as np, itertools",
          "n = 6",
          "W = np.zeros((n, n))",
          "for (j, k), w in zip(itertools.combinations(range(n), 2),",
          "                     [1,1,1,1,1, 1,1,-1,-1, -1,-1,1, 1,-1, -1]):",
          "    W[j, k] = W[k, j] = w",
          "bits = (np.arange(2**n)[:, None] >> np.arange(n)[::-1]) & 1",
          "z = 1 - 2 * bits",
          "C = 0.5 * np.einsum('si,ij,sj->s', z, W, z)       # C = sum w_jk Z_j Z_k",
          "def energy(g, b):",
          "    psi = np.exp(-1j * g * C) / np.sqrt(2**n)       # U_C on |+...+>",
          "    psi = psi.reshape([2] * n)",
          "    for q in range(n):                               # U_B = prod exp(-i b X)",
          "        psi = np.moveaxis(psi, q, 0)",
          "        a, c = psi[0].copy(), psi[1].copy()",
          "        psi[0] = np.cos(b) * a - 1j * np.sin(b) * c",
          "        psi[1] = -1j * np.sin(b) * a + np.cos(b) * c",
          "        psi = np.moveaxis(psi, 0, q)",
          "    p = np.abs(psi.reshape(-1))**2",
          "    return p @ C, p[C == C.min()].sum()",
          "g, b = 0.5 * np.arctan(0.5), -np.pi / 8",
          "E, P = energy(g, b)",
          "print(f'C_min = {C.min():.0f}, <C> = {E:.4f}, ratio = {E / C.min():.4f}, P(ground) = {P:.4f}')",
        ],
      },
      after: [
        "The example generalises in one useful way. For any ±1 SK instance on n spins, the first part of the energy is always M sin4β sin2γ cos^(n−2)2γ with M = n(n − 1)/2 pairs, and its best γ satisfies tan²2γ = 1/(n − 2). For n = 17, the largest SK size on Sycamore, that gives γ ≈ 0.1263; for n = 100 it gives 0.0503. Both sit close to 1/(2√n), which is 0.1213 and 0.0500. That is exactly the scaling Farhi, Goldstone, Gutmann and Zhou found at infinite size, where their optimum γ = 1/2 is quoted for a cost already divided by √n. The optimal angles barely depend on the instance, which is why the paper could run SK with angles fixed in advance.",
      ],
    },
    {
      heading: "Counting the light cone: why grid terms stop caring about n",
      body: [
        "The paper’s explanation for the flat grid curve is a Heisenberg-picture argument, and it can be made concrete by counting. To compute ⟨Z_u Z_v⟩ one can move the operator Z_u Z_v backwards through the circuit. The last mixer layer touches only qubits u and v. The cost layer before it is a product of commuting ZZ rotations, and every rotation that touches neither u nor v commutes with the operator and cancels. So at p = 1 the only gates that matter are the ZZ rotations on edges touching u or v, and the only qubits that matter are u, v and their neighbours.",
        "On a square grid two neighbouring qubits share no neighbours, and each has at most four couplings. The p = 1 light cone of an edge is then at most 8 qubits and 7 ZZ terms, or 14 SYC gates, whatever the size of the chip. On a complete graph the same counting gives all n qubits and 2n − 3 ZZ terms, 31 terms at n = 17. Once the problem is routed through a swap network, the cone covers the whole network, because every qubit’s state passes through gates spread across the line.",
        "Adding layers widens the grid cone. Counting qubits within grid distance p of either end of an edge on an unbounded square lattice gives 8, 18, 32, 50 and 72 qubits for p = 1 to 5, which is 2(p + 1)² (computed for this page). This adds a caveat worth stating: on a 23-qubit patch, an edge’s cone fits inside the chip with room to spare only at p = 1 and p = 2. At p = 3 the unbounded-grid cone of 32 qubits is already larger than the whole patch, so the size-independence argument cannot be tested cleanly at that depth on this device, even though p = 3 was where the measured grid performance peaked.",
      ],
    },
    {
      heading: "The swap-network bill for complete graphs as n grows",
      body: [
        "The paper gives the cost of one SK cost layer as 3n layers of SYC gates. Counting gates instead of layers makes the gap with grid problems easier to see. A linear swap network applies one ZZ-with-swap to each of the n(n − 1)/2 pairs, at three SYC gates each, so one cost layer needs 1.5 n(n − 1) SYC gates. A grid problem on an x × x square patch has 2x(x − 1) edges and needs two SYC gates per edge. The table compares the two for the same number of qubits.",
      ],
      table: {
        caption: "Two-qubit SYC gates per QAOA cost layer: complete graph on a linear swap network versus a hardware-native square grid (computed for this page from the paper’s gate costs)",
        headers: ["n qubits", "Pairs in complete graph", "SYC gates, swap network", "SYC layers, swap network (3n)", "Edges on √n × √n grid", "SYC gates, grid", "Ratio"],
        rows: [
          ["4", "6", "18", "12", "4", "8", "2.25"],
          ["9", "36", "108", "27", "12", "24", "4.5"],
          ["16", "120", "360", "48", "24", "48", "7.5"],
          ["17", "136", "408", "51", "not square", "–", "–"],
          ["25", "300", "900", "75", "40", "80", "11.25"],
          ["49", "1,176", "3,528", "147", "84", "168", "21"],
          ["100", "4,950", "14,850", "300", "180", "360", "41.25"],
        ],
      },
      after: [
        "The ratio works out to 3√n(√n + 1)/8, which is about 3n/8 for large n, so a complete graph costs a factor proportional to n more two-qubit gates than a grid problem of the same size. At the paper’s largest SK size, n = 17, one cost layer is 408 SYC gates and three layers are 1,224, before counting single-qubit gates. That is consistent with the abstract’s description of compiled circuits with several thousand gates.",
        "Better swap patterns change the constants, not the shape. Kivlichan and coauthors showed in 2018 that a linear swap network of exactly N layers and about N²/2 two-qubit gates reaches every pair on a line. Weidenfeller and coauthors (2022) proved that n − 2 swap layers are optimal on a line and gave a grid strategy with at most n/2 + √n + 1/2 swap layers when n is a perfect square; for n = 100 their exact count ⌈x/2⌉(x + 1) is 55 layers against 98 on a line. Every pair still needs its own gate, so the quadratic gate count stays.",
      ],
    },
    {
      heading: "A rough fidelity budget for the compiled circuits",
      body: [
        "The paper reports an average SYC fidelity of 99.4% from cross-entropy benchmarking. A crude way to turn that into an expectation for the compiled circuits is to multiply: if every two-qubit gate independently keeps the state intact with probability 0.994, a circuit with G such gates keeps it with probability about 0.994^G. Under the global depolarising model, which the paper found describes its SK data well, the measured ratio is roughly that factor times the ideal ratio. The numbers below are an illustration of this rule, not values from the paper.",
      ],
      table: {
        caption: "Crude circuit fidelity 0.994^G for SK on a linear swap network, G = 1.5 n(n − 1) × p SYC gates (illustration computed for this page; ignores single-qubit and readout errors)",
        headers: ["n", "SYC gates at p = 1", "Fidelity at p = 1", "Fidelity at p = 2", "Fidelity at p = 3"],
        rows: [
          ["5", "30", "0.835", "0.697", "0.582"],
          ["9", "108", "0.522", "0.273", "0.142"],
          ["13", "234", "0.245", "0.060", "0.015"],
          ["17", "408", "0.086", "0.0074", "0.00063"],
        ],
      },
      after: [
        "Two things follow. The rule reproduces the shape the paper saw: fidelity falls exponentially in n² for SK, so the measured ratio heads towards zero, while a grid edge’s p = 1 light cone of 14 SYC gates keeps about 0.994¹⁴ ≈ 0.92 at any n. But at n = 17 and p = 3 the rule predicts a factor below 10⁻³, too small to show up above random guessing with tens of thousands of shots, whereas the paper reports a signal above random there. So the product rule is too pessimistic for these circuits. Not every gate error destroys the measured ZZ terms, and the paper’s own fitted model, with one factor per qubit rather than per gate, is the better description. The table is useful as an order-of-magnitude warning, not as a prediction.",
        "The same count explains why depth helped grid problems: each extra grid layer adds a fixed number of gates, so the ideal gain can outweigh the added error up to a point, which the paper located at p = 3, while each extra SK layer adds 1.5 n(n − 1) gates.",
      ],
    },
    {
      heading: "From 17 spins to infinitely many: the ideal ceiling at p = 1",
      body: [
        "How good would p = 1 QAOA be on SK with a perfect device? Farhi, Goldstone, Gutmann and Zhou derived the answer at infinite size. For the cost divided by √n, the p = 1 energy per spin is γ e^(−2γ²) sin4β, lowest at γ = 1/2 and β = −π/8, where it equals −1/√(4e) ≈ −0.3033. The true ground-state energy per spin in the same units is the Parisi value, −0.763166. So in the paper’s yardstick, the ideal p = 1 ratio at infinite size is 0.3033/0.7632 ≈ 0.397 (computed for this page).",
        "Small instances do better than that, because their C_min is less negative relative to n^(3/2). We computed the ideal ratio for ten random ±1 instances at each size, once at the fixed angles γ = 1/(2√n), β = −π/8, and once after a local Nelder–Mead search starting there.",
      ],
      table: {
        caption: "Ideal (noiseless) p = 1 QAOA on random ±1 SK instances, mean over ten instances per size (computed for this page; the infinite-size row uses the values of Farhi, Goldstone, Gutmann and Zhou)",
        headers: ["n", "Mean C_min / n^(3/2)", "Ratio at fixed angles", "Ratio after local search"],
        rows: [
          ["6", "−0.585", "0.528", "0.545"],
          ["8", "−0.628", "0.486", "0.491"],
          ["10", "−0.601", "0.490", "0.496"],
          ["12", "−0.659", "0.478", "0.481"],
          ["14", "−0.645", "0.463", "0.464"],
          ["17", "−0.639", "0.472", "0.473"],
          ["infinite", "−0.763 (Parisi value)", "0.397", "0.397"],
        ],
      },
      after: [
        "Two points come out of the table. Fixed angles lose almost nothing: at n = 17 the local search improves the mean ratio by only 0.001, which supports the paper’s choice of instance-independent parameters for SK. And the ideal ceiling at p = 1 is under 0.5 even for small n, so on SK the hardware was never chasing a large target; the measured curves that approach zero have to be read against a ceiling of about 0.47 at n = 17, not 1. Farhi and coauthors also show that larger p raises the ceiling: at p = 11 their energy is at most −0.6393, just past the −2/π ≈ −0.6366 of the standard semidefinite programming method. Each extra layer on Sycamore, though, costs another 408 SYC gates at n = 17.",
      ],
    },
    {
      heading: "QAOA hardware runs before and after, side by side",
      body: [
        "The Google experiment sits in a short line of QAOA hardware papers. The table lists the ones whose pages were opened for this summary, with the largest hardware instance each reported. The metrics differ between papers, so the table compares setups, not scores.",
      ],
      table: {
        caption: "Selected QAOA hardware experiments (sizes and details as reported by each source; a snapshot, not a ranking)",
        headers: ["Preprint year", "Team", "Platform", "Largest hardware instance", "Connectivity", "Source"],
        rows: [
          ["2017", "Otterbach et al., Rigetti", "Superconducting", "19 qubits, p = 1, Bayesian optimisation", "Problem matched to the chip", "As summarised in Harrigan et al."],
          ["2019", "Pagano et al.", "Trapped ions", "Up to 40 qubits at p = 1; 20 qubits at p = 2", "All-to-all long-range Ising, no swaps", "arXiv:1906.02700, full text"],
          ["2020", "Harrigan et al., Google", "Superconducting (Sycamore)", "Grid 23, MaxCut 22, SK 17 qubits", "Planar grid; swaps for MaxCut and SK", "arXiv:2004.04197, full text"],
          ["2022", "Weidenfeller et al.", "Superconducting (IBM)", "27-qubit hardware-native graph, depth 2, 56 CNOTs per layer", "Hardware-native graph; swap strategies analysed for line, grid and heavy-hex maps", "arXiv:2202.03459, full text"],
          ["2023", "Shaydulin et al.", "Trapped ions (Quantinuum H1-1, H2)", "LABS with N = 18 at p = 1, about 10³ two-qubit gates", "All-to-all; error detection with six ancillas", "arXiv:2308.02342, full text"],
        ],
      },
      after: [
        "The trapped-ion runs make the paper’s point from the other side. Pagano and coauthors reported a normalised performance of 93.8 ± 0.4% at N = 20 and p = 1, against 96.1% in theory, on a long-range Ising model that their native interactions produce directly; their metric is their own and is not the same as ⟨C⟩/C_min. When the hardware graph matches the problem, size costs little. Shaydulin and coauthors’ hardware is all-to-all too; their reported scaling, a time to solution growing as 1.21^N for QAOA with quantum minimum finding against 1.34^N for the best classical heuristic, comes from noiseless simulation, not from the hardware runs.",
      ],
    },
    {
      heading: "What the paper is often quoted as showing, and what stays open",
      body: [
        "Because its headline plot shows a flat line, the paper is sometimes cited for more than it measured. The list below separates what it supports from common overreadings, and then lists questions it left open.",
      ],
      bullets: [
        "Quoted: QAOA performance is independent of problem size on Sycamore. Supported only for problems on the chip’s own grid, and, by the light-cone count above, cleanly only at p = 1 and 2 at these sizes. For the non-planar families, the paper shows the opposite.",
        "Quoted: Google showed QAOA working on 23-qubit optimisation problems. True for grid problems, which the authors themselves describe as efficient to solve classically on average. The largest non-planar problem was 22 qubits for MaxCut and 17 for SK.",
        "Quoted: the experiment is evidence for quantum advantage in optimisation. The authors say the opposite: no existing processor outperforms classical heuristics, and the prospects for QAOA advantage are unclear.",
        "Quoted: more layers always help. On grid problems the mean over 130 instances peaked at p = 3; deeper circuits did worse on this device.",
        "Open: how much of the routing penalty can be removed by better compilation, native multi-qubit interactions or hardware with richer connectivity. Weidenfeller and coauthors argue that dense problems will need gate fidelities beyond error-correction thresholds to run well on sparse chips.",
        "Open: whether any problem family exists where QAOA at depths runnable on noisy hardware beats the best classical method. The 2023 LABS study is the strongest simulated evidence so far, and its authors present it as evidence, not proof.",
        "Open: whether QAOA can become a standard device benchmark with a defined score, as the paper proposed. QAOA runs are common in hardware papers, but no agreed score of the kind the paper sketched appears in the sources checked for this page.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Approximate Optimization of Non-Planar Graph Problems on a Planar Superconducting Processor (arXiv abstract page)", url: "https://arxiv.org/abs/2004.04197", publisher: "arXiv (Harrigan, Sung, Neeley and coauthors, Google Quantum AI)", note: "Opened 29 December 2026. Checked the exact title, the 86-author list from Matthew P. Harrigan and Kevin J. Sung to Ryan Babbush, submission on 8 April 2020 and version 3 of 30 January 2021, the DOI 10.1038/s41567-020-01105-y, and the abstract: landscapes matching theory up to 23 qubits, size-independent performance on hardware-native problems, decay on compiled SK and MaxCut problems still above random guessing for several thousand gates, and the proposal of QAOA as a device-level benchmark." },
    { title: "Quantum Approximate Optimization of Non-Planar Graph Problems on a Planar Superconducting Processor (full text)", url: "https://arxiv.org/pdf/2004.04197", publisher: "arXiv PDF", note: "Opened 29 December 2026. Read the full text: 23 of 54 qubits; family definitions and sizes (grid n = 2–23, p ≤ 5; MaxCut n = 4–22 even, p ≤ 3; SK n = 3–17, p ≤ 3); SYC = fSim(π/2, π/6); gate costs ZZ = 2, swap = 3, ZZ with swap = 3 SYC; eight SYC layers per grid cost layer and 3n for SK; 99.4% two-qubit and 95.9% readout fidelity; 4.4% median readout error; 50 × 50 landscapes with 50,000 repetitions; model gradient descent with six evaluations of 25,000 shots; 130 instances peaking at p = 3; the depolarising fit; the survey of earlier experiments; the statements on classical ease and advantage; the author list and affiliations." },
    { title: "Quantum approximate optimization of non-planar graph problems on a planar superconducting processor", url: "https://www.nature.com/articles/s41567-020-01105-y", publisher: "Nature Physics", note: "Opened 29 December 2026. Checked the journal, volume 17, issue 3, pages 332–336, online publication on 4 February 2021 and the March 2021 issue date." },
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "arXiv (Farhi, Goldstone and Gutmann, MIT)", note: "Opened 29 December 2026. Checked the authors, submission on 14 November 2014, and the abstract’s result that p = 1 on 3-regular graphs gives a cut at least 0.6924 times the optimum." },
    { title: "The Quantum Approximate Optimization Algorithm and the Sherrington-Kirkpatrick Model at Infinite Size", url: "https://arxiv.org/pdf/1910.08187", publisher: "arXiv PDF (Farhi, Goldstone, Gutmann and Zhou)", note: "Opened 29 December 2026. Read the full text: the cost normalised by 1/√n with mean-zero, unit-variance couplings including ±1; the p = 1 formula γ e^(−2γ²) sin 4β with optimum −1/√(4e) ≈ −0.303265 at γ = 1/2, β = −π/8; the Parisi value −0.763166; the spectral and SDP value −2/π; the p = 11 bound of −0.6393; and the concentration result that lets angles be fixed in advance." },
    { title: "Quantum Approximate Optimization of the Long-Range Ising Model with a Trapped-Ion Quantum Simulator", url: "https://arxiv.org/pdf/1906.02700", publisher: "arXiv PDF (Pagano, Bapat, Becker and coauthors)", note: "Opened 29 December 2026. Read the full text: up to 40 ions at p = 1; landscapes and gradient descent at N = 12 and 20; p = 2 at N = 20; normalised performance 93.8 ± 0.4% (theory 96.1%) at N = 20, p = 1 and 93.9 ± 0.3% (theory 98.4%) at p = 2; Mølmer–Sørensen-type all-to-all couplings falling as 1/|i − j|^α with α about 1; runtime roughly independent of qubit number." },
    { title: "Quantum Simulation of Electronic Structure with Linear Depth and Connectivity", url: "https://arxiv.org/abs/1711.04789", publisher: "arXiv (Kivlichan, McClean, Wiebe, Gidney, Aspuru-Guzik, Chan and Babbush)", note: "Opened 29 December 2026. Checked the authors, the Physical Review Letters DOI 10.1103/PhysRevLett.120.110501, and the abstract’s fermionic swap network: a Trotter step in exactly N depth with N²/2 two-qubit gates on a linearly connected array." },
    { title: "Scaling of the quantum approximate optimization algorithm on superconducting qubit based hardware (abstract page)", url: "https://arxiv.org/abs/2202.03459", publisher: "arXiv (Weidenfeller, Valor, Gacon, Tornow, Bello, Woerner and Egger)", note: "Opened 29 December 2026. Checked the seven authors, the DOI 10.22331/q-2022-12-07-870, and the abstract: swap strategies for dense problems on line, grid and heavy-hex coupling maps, and the entropic argument that dense problems need gate fidelities well beyond current levels." },
    { title: "Scaling of the quantum approximate optimization algorithm on superconducting qubit based hardware (full text)", url: "https://arxiv.org/pdf/2202.03459", publisher: "arXiv PDF", note: "Opened 29 December 2026. Read the full text: n − 2 swap layers optimal on a line; ⌈x/2⌉(x + 1) ≤ n/2 + √n + 1/2 layers on an x × x grid; heavy-hex bound; the 27-qubit hardware-native run on ibmq_mumbai with 56 CNOTs per QAOA layer at depth two; the 7-qubit runs on ibm_nairobi; and the statement that non-hardware-native problems will need fidelities above error-correction thresholds." },
    { title: "Evidence of Scaling Advantage for the Quantum Approximate Optimization Algorithm on a Classically Intractable Problem (abstract page)", url: "https://arxiv.org/abs/2308.02342", publisher: "arXiv (Shaydulin and 28 coauthors)", note: "Opened 29 December 2026. Checked the 29-author list from Ruslan Shaydulin to Marco Pistoia, submission on 4 August 2023 and version 2 of 2 June 2024, the DOI 10.1126/sciadv.adm6761, and the abstract: LABS, noiseless simulation to 40 qubits, better scaling than branch-and-bound, and hardware runs on Quantinuum processors with error detection." },
    { title: "Evidence of Scaling Advantage for the Quantum Approximate Optimization Algorithm on a Classically Intractable Problem (full text)", url: "https://arxiv.org/pdf/2308.02342", publisher: "arXiv PDF", note: "Opened 29 December 2026. Read the full text for the numbers used here: QAOA at p = 12 time to solution 1.46^N; with quantum minimum finding 1.21^N; memetic tabu 1.34^N; largest hardware instance N = 18 at p = 1 on H1-1 and H2 with about 10³ two-qubit gates; six-ancilla error detection reducing the gap to noiseless results by 54% on average." },
    { title: "A Review on Quantum Approximate Optimization Algorithm and its Variants", url: "https://arxiv.org/abs/2306.09198", publisher: "arXiv (Blekos, Brand, Ceschini, Chou, Li, Pandya and Summer)", note: "Opened 29 December 2026. Checked the seven authors, submission in June 2023, the DOI 10.1016/j.physrep.2024.03.002, and the abstract’s scope: performance across problem instances, hardware issues such as error susceptibility and noise resilience, variants, and the open question of when QAOA can outperform classical algorithms." },
  ],
};
