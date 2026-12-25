import type { DeepProfile } from "../deepTypes";

export const quantumPagerank: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Paparo and Martin-Delgado defined, and what they did not claim",
      body: [
        "The protocol in Google in a Quantum Network (Paparo and Martin-Delgado, Scientific Reports 2, 444, 2012; arXiv 1112.2079, December 2011) starts from the classical Google matrix G = αE + (1 − α)/N, where E is the hyperlink matrix with dangling pages patched. The full text notes that Brin and Page chose α = 0.85. It then quantizes the Markov chain with Szegedy’s procedure on the space ℂᴺ ⊗ ℂᴺ spanned by directed edges, where the order of the two factors matters because the graph is directed.",
        "Each page j gets the state |ψⱼ⟩ = |j⟩₁ ⊗ Σₖ √Gₖⱼ |k⟩₂, a superposition of the edges leaving j weighted by the square roots of the transition probabilities. The projector Π = Σⱼ |ψⱼ⟩⟨ψⱼ| defines a reflection 2Π − 1, and the walk step is U = S(2Π − 1), with S the swap of the two registers. The authors describe one step as a coin flip followed by a swap, and they use the double step U² = (2SΠS − 1)(2Π − 1) so that edges are reversed an even number of times.",
        "The initial state is the equal superposition (1/√N) Σⱼ |ψⱼ⟩. The instantaneous quantum PageRank of page Pᵢ at step m, written I_q(Pᵢ, m), is the probability that the second register is found at i after m applications of U². These values sum to 1 at every m. Because the walk is unitary they never converge, so the paper defines the time average ⟨I_q(Pᵢ)⟩ = (1/M) Σₘ I_q(Pᵢ, m) and a spread ΔI_q(Pᵢ), the standard deviation over the same window.",
        "Two design choices limit what the protocol can promise. First, the authors require that the quantum PageRank can be computed on a classical computer in polynomial time, because they imagine a near-term setting with quantum memories and network links but no large quantum computer. Second, they note that the dynamics live in a subspace of dimension at most 2N inside the N²-dimensional space, which keeps simulations cheap. Neither the 2012 paper nor the 2013 follow-up claims a running-time speedup; the 2013 paper states that it does not focus on quantum speedups or resource analysis.",
      ],
      bullets: [
        "Binary tree with three levels (seven pages): the root’s quantum score oscillates and at times exceeds its classical value; on average the hierarchy is kept. The authors’ Table I lists classical 0.37291, 0.18012, 0.06671 against average quantum 0.355905, 0.151437, 0.085305 for levels 1, 2, 3.",
        "General seven-page directed graph: the time averages reorder pages. The authors report page 6 rising from a classical 0.047981 to an average of 0.131345, above page 3, while pages 7 and 5 stay first and second (averages 0.228169 and 0.217691).",
      ],
    },
    {
      heading: "An eight-page test web with a hub, a dangling page and two ties",
      body: [
        "To check every number on this page, we built a small web that contains the features that matter for PageRank and that differs from the seven-page graphs above. It has 13 links: A → B, C, D; B → A, E; C → A; D → A, E; E → A, F; G → A; H → B, C. Page F has no out-links (a dangling page), so its column of E is replaced by 1/8 everywhere. Page A is the hub with five in-links. Pages G and H have no in-links. These choices are illustrations made for this page.",
        "The Google matrix is G = 0.85 E + 0.15/8. Solving (G − 1)x = 0 with Σx = 1 exactly gives the classical PageRank in the table below. Two exact ties appear for different reasons. B and C each receive one third of A’s flow and half of H’s, and nothing else, so they must be equal. G and H receive only the teleport share and the dangling share from F, so they too must be equal at 0.0279.",
        "The power method starts from the uniform vector and multiplies by G. Its first iterate is A 0.4039, B 0.1206, C 0.1206, D 0.0674, E 0.1383, F 0.0852, G 0.0320, H 0.0320, and the L1 change per iteration falls 0.584, 0.294, 0.215, 0.132, 0.070, 0.035, 0.016. It needs 11 iterations for a change below 10⁻³, 20 for 10⁻⁶ and 31 for 10⁻¹⁰. The guaranteed rate is the second eigenvalue bound |λ₂| ≤ α, which the 2014 review by Paparo and coauthors also states; at α = 0.85 that bound would allow up to about 142 iterations for 10⁻¹⁰. This graph converges faster because its actual |λ₂| is 0.4514.",
      ],
      table: {
        caption: "Classical PageRank of the eight-page test web, α = 0.85, exact linear solve (computed for this page, 25 December 2026)",
        headers: ["Page", "In-links", "Out-links", "Classical PageRank", "Classical rank"],
        rows: [
          ["A", "B, C, D, E, G (5)", "B, C, D", "0.3321", "1"],
          ["E", "B, D (2)", "A, F", "0.1366", "2"],
          ["B", "A, H (2)", "A, E", "0.1338", "3 (tied)"],
          ["C", "A, H (2)", "A", "0.1338", "3 (tied)"],
          ["D", "A (1)", "A, E", "0.1220", "5"],
          ["F", "E (1)", "none (dangling)", "0.0859", "6"],
          ["G", "none", "A", "0.0279", "7 (tied)"],
          ["H", "none", "B, C", "0.0279", "7 (tied)"],
        ],
      },
      after: [
        "The scores sum to 1. Brin and Page’s 1998 formula, PR(A) = (1 − d) + d(PR(T₁)/C(T₁) + … + PR(Tₙ)/C(Tₙ)), describes the same kind of fixed point, scaled so that scores average 1 rather than sum to 1; dangling pages such as F need a separate rule in either form.",
      ],
    },
    {
      heading: "Running the Szegedy walk on the test web",
      body: [
        "We built the 64 states |j, k⟩, the eight vectors |ψⱼ⟩, the reflection 2Π − 1, the swap S and U = S(2Π − 1) as dense 64 × 64 matrices in NumPy and checked that U is orthogonal (U is real here, so unitary means orthogonal). The initial state has norm exactly 1, because the eight |ψⱼ⟩ are orthonormal.",
        "Three structural facts were checked directly. First, the span of the 16 vectors |ψⱼ⟩ and S|ψⱼ⟩ has dimension 16 = 2N and is invariant under U, as Paparo and Martin-Delgado state. Second, the 16 eigenphases of U on that subspace are exactly ±arccos λ for the eight eigenvalues λ of the symmetric matrix Dⱼₖ = √(Gⱼₖ Gₖⱼ), which are 0.8514, 0.2757, 0.0612, 0.0140, 0, −0.0490, −0.1907 and −0.7063. That is Szegedy’s 2004 spectral relation for a product of two reflections, seen in numbers. Third, the instantaneous score at m = 0 equals one classical step from the uniform vector, G·(1/N), which is the first power-method iterate above.",
        "One difference from the symmetric case is visible. For a reversible chain the largest eigenvalue of D is 1. The Google matrix of a directed graph violates detailed balance (by up to 0.057 in Gₖⱼπⱼ − Gⱼₖπₖ on this graph), and the largest eigenvalue of D is 0.8514. The walk therefore has no stationary component at all: every frequency on the subspace is non-zero, and the probabilities oscillate around averages that are not the classical PageRank.",
      ],
      table: {
        caption: "Instantaneous quantum PageRank I_q(Pᵢ, m) for the first nine double steps (exact simulation for this page, 25 December 2026)",
        headers: ["m", "A", "B", "C", "D", "E", "F", "G", "H"],
        rows: [
          ["0", "0.4039", "0.1206", "0.1206", "0.0674", "0.1383", "0.0852", "0.0320", "0.0320"],
          ["1", "0.4039", "0.1206", "0.1206", "0.0674", "0.1383", "0.0852", "0.0320", "0.0320"],
          ["2", "0.1654", "0.1672", "0.0276", "0.1661", "0.3528", "0.0709", "0.0245", "0.0255"],
          ["3", "0.5193", "0.1139", "0.1808", "0.1219", "0.0226", "0.0098", "0.0132", "0.0184"],
          ["4", "0.1823", "0.1891", "0.1199", "0.0893", "0.2274", "0.1481", "0.0256", "0.0183"],
          ["5", "0.1711", "0.1810", "0.0230", "0.1775", "0.1964", "0.1546", "0.0395", "0.0568"],
          ["6", "0.2935", "0.1329", "0.1980", "0.2356", "0.0651", "0.0345", "0.0229", "0.0175"],
          ["7", "0.1969", "0.2703", "0.1808", "0.1600", "0.1435", "0.0103", "0.0156", "0.0226"],
          ["8", "0.1741", "0.2098", "0.1338", "0.1544", "0.1669", "0.0910", "0.0300", "0.0401"],
        ],
      },
      after: [
        "By step 2 the B–C tie is already broken in the instantaneous values (0.1672 against 0.0276), and E briefly holds more probability than A. At step 3 A reaches 0.5193, above its classical 0.3321. These swings are why single snapshots cannot be used as a ranking.",
      ],
    },
    {
      heading: "Time averages, fluctuations and the broken ties",
      body: [
        "Averaging 10,000 double steps gives the quantum PageRank below. To check that the window is long enough, we also computed the exact infinite-time average by projecting the initial state onto the 15 distinct eigenvalues of U² on the subspace (−1 appears twice because D has an eigenvalue 0) and summing the squared projections at each page. The 10,000-step average agrees with that limit to within 0.000059 at every page.",
      ],
      table: {
        caption: "Classical PageRank against the time-averaged Szegedy-walk PageRank, 10,000 double steps, α = 0.85 (computed for this page, 25 December 2026)",
        headers: ["Page", "Classical (rank)", "Quantum average (rank)", "Std. dev.", "Min to max over 10,000 steps", "Steps above classical value"],
        rows: [
          ["A", "0.3321 (1)", "0.2674 (1)", "0.1186", "0.0237 to 0.6487", "27.3%"],
          ["E", "0.1366 (2)", "0.1830 (2)", "0.1037", "0.0012 to 0.5607", "64.0%"],
          ["B", "0.1338 (3=)", "0.1529 (3)", "0.0518", "0.0130 to 0.3255", "62.9%"],
          ["D", "0.1220 (5)", "0.1472 (4)", "0.0617", "0.0062 to 0.3627", "64.6%"],
          ["C", "0.1338 (3=)", "0.1051 (5)", "0.0750", "0.0022 to 0.4137", "31.2%"],
          ["F", "0.0859 (6)", "0.0707 (6)", "0.0482", "0.0012 to 0.2264", "37.0%"],
          ["H", "0.0279 (7=)", "0.0421 (7)", "0.0278", "0.0014 to 0.1523", "63.1%"],
          ["G", "0.0279 (7=)", "0.0316 (8)", "0.0180", "0.0006 to 0.0872", "52.9%"],
        ],
      },
      after: [
        "What changed. Of the 26 page pairs that classical PageRank orders strictly, 25 keep their order and one reverses: D passes C. Both classical ties are split: B over C by 0.048 and H over G by 0.011. In both ties the winner is the page with two out-links rather than one (B links to A and E, C only to A; H links to B and C, G only to A). That is consistent with interference responding to outgoing structure, though two cases are not enough to call it a rule. The total variation distance between the two distributions is 0.109.",
        "What stayed. A is first in both rankings, and the top two pages are the same. The quantum distribution is flatter: A’s share falls from 33.2% to 26.7%, and the ratio of the top score to the bottom one drops from 11.9 to 8.5. Paparo and coauthors reported the same flattening on larger networks in 2013 as a smaller power-law exponent.",
        "How noisy it is. A is the single most likely page at only 53.5% of the 10,000 steps (E is most likely at 30.3%). Running averages converge slowly: the largest error against the exact limit is 0.023 after 10 steps, 0.012 after 50, 0.0036 after 100, 0.0013 after 500 and 0.00042 after 1,000. The 50-step average puts G above H, the reverse of the long-run order; from 100 steps on the order matches the limit.",
      ],
      code: {
        caption: "Classical and quantum PageRank of the eight-page web. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Output (page, classical, quantum): A 0.3321 0.2674; B 0.1338 0.1529; C 0.1338 0.1051; D 0.1220 0.1472; E 0.1366 0.1830; F 0.0859 0.0707; G 0.0279 0.0316; H 0.0279 0.0421.",
        lines: [
          "import numpy as np",
          "names, N, a = \"ABCDEFGH\", 8, 0.85",
          "links = {\"A\":\"BCD\",\"B\":\"AE\",\"C\":\"A\",\"D\":\"AE\",\"E\":\"AF\",\"F\":\"\",\"G\":\"A\",\"H\":\"BC\"}",
          "E = np.zeros((N, N))",
          "for j, outs in links.items():",
          "    for k in (outs or names):            # dangling F links to every page",
          "        E[names.index(k), names.index(j)] = 1 / len(outs or names)",
          "G = a * E + (1 - a) / N                  # Google matrix, columns sum to 1",
          "w, v = np.linalg.eig(G)",
          "pr = np.real(v[:, np.argmax(np.real(w))]); pr /= pr.sum()",
          "psi = np.zeros((N, N * N))               # |psi_j> = |j> ⊗ sum_k sqrt(G_kj)|k>",
          "for j in range(N):",
          "    psi[j, j * N:(j + 1) * N] = np.sqrt(G[:, j])",
          "S = np.eye(N * N)[[k * N + j for j in range(N) for k in range(N)]]  # swap",
          "U = S @ (2 * psi.T @ psi - np.eye(N * N))",
          "U2, state, avg = U @ U, psi.sum(0) / np.sqrt(N), np.zeros(N)",
          "M = 10000",
          "for m in range(M):",
          "    avg += (np.abs(state.reshape(N, N)) ** 2).sum(0) / M",
          "    state = U2 @ state",
          "for n, c, q in zip(names, pr, avg):",
          "    print(n, f\"{c:.4f}\", f\"{q:.4f}\")",
        ],
      },
    },
    {
      heading: "Cost: the power method against the quantum walk construction",
      body: [
        "Classically, one power iteration on a sparse graph touches each link once and adds two rank-one corrections, one for teleportation and one for dangling pages: about L + 2N operations, 29 on the test web. The 31 iterations to 10⁻¹⁰ cost under a thousand arithmetic operations. Brin and Page reported in 1998 that PageRank for 26 million pages took a few hours on a medium-size workstation, with link maps of up to 518 million hyperlinks.",
        "A quantum computer running the walk would need two registers of ⌈log₂ N⌉ qubits and, for every step, the reflection 2Π − 1. That reflection is built from a unitary that maps |j⟩|0⟩ to |ψⱼ⟩, so the device must prepare column j of G coherently for any j in superposition. Because of the teleport term every column has N nonzero entries; no source we opened gives a gate count for this step. The reading-out step is the clearer bottleneck: the time-averaged distribution is obtained by measuring at random times, so every score costs repeated runs.",
        "The sample counts below are estimates made for this page. If each run picks m uniformly from 0 to 999 and measures the page register once, the outcomes follow the time-averaged distribution exactly. To tell two pages with averages p and q apart at three standard deviations needs roughly 9(p + q)/(p − q)² runs. For the top pair A and E that is about 570 runs; for the close pair H and G about 6,000. At an average depth of 499.5 double steps, ordering H and G costs about 3.0 million applications of U².",
      ],
      table: {
        caption: "Resources for the eight-page example and how they scale (counts computed for this page; the 50-billion-page figure is from the 2014 review by Paparo and coauthors and is used only as an illustration)",
        headers: ["Quantity", "Classical power method", "Szegedy-walk quantum PageRank"],
        rows: [
          ["State size", "8 numbers (N)", "6 qubits, 64 amplitudes; dynamics in 16 dimensions (2N)"],
          ["Cost per step", "About L + 2N = 29 operations", "One reflection 2Π − 1 (coherent preparation of a dense column of G) and one swap"],
          ["Steps to answer", "31 iterations for 10⁻¹⁰ change", "Average over about 1,000 double steps; 100 needed before the order settles here"],
          ["Repetitions", "None", "About 570 runs to order A and E, about 6,000 to order H and G at 3σ"],
          ["Output", "Full score vector", "Samples of pages; scores only as estimated frequencies"],
          ["Scaling with N", "O(L + N) per iteration, iterations bounded by log(ε)/log α", "2⌈log₂ N⌉ qubits (72 for 5 × 10¹⁰ pages); runs grow as 1/gap² for close pages"],
          ["Classical simulability", "Not applicable", "Polynomial in N by the authors’ design"],
        ],
      },
    },
    {
      heading: "Larger networks: secondary hubs, scale-free structure and the damping factor",
      body: [
        "Quantum Google in a Complex Network (Paparo, Müller, Comellas and Martin-Delgado, Scientific Reports 3, 2773, 2013) applied the same protocol to directed scale-free networks of 32, 64, 128 and 256 nodes, Erdős–Rényi random graphs of 64 nodes, hierarchical graphs and a real subgraph of pages linking to www.epa.gov. The results below are the authors’ reported values from classical simulations of the walk.",
        "The 2014 review by the same four authors, Quantum Google Algorithm: Construction and Application to Complex Networks, restates the protocol as four steps (write the Google matrix, define the initial state and U², diagonalise U² inside the 2N-dimensional subspace, compute the instantaneous and averaged scores) and lists open directions: a dissipative version, random node failures, and rankings with qubits placed at the nodes.",
        "Loke, Tang, Rodriguez, Small and Wang (arXiv 1511.04823, 2015) compared three quantum measures: Paparo’s time average, a new maximum-probability measure (the largest probability a node reaches over the window), and the steady state of a continuous-time open-system walk introduced by Sánchez-Burillo and coauthors. They used outerplanar hierarchical networks and ensembles of ten scale-free and ten Erdős–Rényi networks with 32 to 512 nodes. Their abstract reports that all three quantum measures distinguish the three network types, highlight secondary hubs and break ties among peripheral nodes, and that the evolution time needed does not grow significantly with network size. In the full text the averaging window is set to twice the mean oscillation period of the five top nodes, and that period levels off at about 20 steps for the hierarchical networks.",
      ],
      table: {
        caption: "Published findings on quantum PageRank in simulation (authors’ reported values; all from classical numerical simulation)",
        headers: ["Source and year", "Networks", "Reported finding"],
        rows: [
          ["Paparo and Martin-Delgado, Sci. Rep. 2012", "Binary tree, 7 pages; general directed graph, 7 pages", "Tree hierarchy kept on average; general graph reordered (page 6 from 0.047981 to 0.131345)"],
          ["Paparo et al., Sci. Rep. 2013", "Scale-free, 32 to 256 nodes; Erdős–Rényi, 64 nodes; web subgraph around www.epa.gov", "Secondary hubs highlighted: about three times as many in an ensemble of 29 networks of 256 nodes"],
          ["Paparo et al., Sci. Rep. 2013", "Same web subgraph", "Power-law exponent 0.30 for the quantum ranking against 0.45 classically (flatter importance)"],
          ["Paparo et al., Sci. Rep. 2013", "Scale-free, 128 nodes, α from 0.01 to 0.98", "Minimum fidelity between quantum rankings about 0.91; classical rankings fell below 0.4 at extreme α"],
          ["Paparo et al., Sci. Rep. 2013", "16 and 32 nodes, 100 networks each", "Quantum ranking possibly more sensitive to removal of top hubs (stated as a conjecture)"],
          ["Loke et al., arXiv 2015", "Hierarchical; scale-free and Erdős–Rényi, 32 to 512 nodes", "Three quantum measures separate network types and break peripheral ties; window does not grow significantly with N"],
        ],
      },
      after: [
        "On the test web, repeating both rankings at α = 0.5, 0.7, 0.85 and 0.95 (5,000 double steps each) gives the quantum order A, E, B, D, C, F, H, G for the last three values, with F and C swapped at α = 0.5. The classical order also moves little (E drops to fourth at α = 0.5) and keeps the G–H tie throughout, so a graph this small cannot test the 2013 claim.",
      ],
    },
    {
      heading: "The adiabatic route to the classical PageRank vector",
      body: [
        "Garnerone, Zanardi and Lidar’s Adiabatic quantum algorithm for search engine ranking (arXiv 1109.6546, September 2011; Physical Review Letters 108, 230506, 2012) asks a different question. It does not change the ranking; it prepares a pure quantum state that encodes the classical PageRank vector, by slow (adiabatic) evolution from an easy initial Hamiltonian to one whose ground state carries that encoding.",
        "Their abstract makes three claims, each with its own status. Numerical simulations suggest the preparation time scales, on average, polylogarithmically with the number of pages; the authors attribute this to the out-degree distribution of the web graph. The top log(n) entries of the state can be estimated with a polynomial quantum speedup. And the state supports q-sampling protocols that need exponentially fewer measurements than classical schemes for the same task, which they suggest could decide whether a classical PageRank update is needed.",
        "The first claim is numerical evidence about typical graphs, not a theorem. The second gives a polynomial, not exponential, gain on a narrow output. The third compares sampling tasks rather than the full ranking. For the adiabatic method in general and why the runtime depends on the minimum spectral gap, see the lesson on adiabatic quantum computing and the adiabatic theorem entry in the dictionary.",
      ],
    },
    {
      heading: "Photonic experiments: what has and has not been run",
      body: [
        "No experiment has run Paparo and Martin-Delgado’s discrete-time Szegedy walk on a realistic graph. The experiments that exist use continuous-time quantum walks, where the graph enters through a Hamiltonian rather than a coin and swap, on graphs of a few vertices.",
        "Wu, Izaac, Li, Wang, Chen, Zhu, Wang and Ma (arXiv 1912.08411, December 2019, Nanjing University and the University of Western Australia) encoded a four-level system in the polarisation and two paths of single photons from a spontaneous parametric down-conversion source. A directed graph makes the Hamiltonian non-Hermitian, and the authors realise the non-unitary parts with loss. They report a three-vertex graph whose quantum centralities match classical PageRank, and a four-vertex graph where, in their account, classical PageRank gives all four vertices the same centrality while the quantum walk ranks vertices 1 and 2 above 3 and 4. Their quantum centrality is the vertex probability averaged over a period. They report optical transmission of about 1.5% to 4.6% for the three-vertex circuit.",
        "Wang, Shi, Xiao, Wang, Joglekar and Xue (Optica 7, 1524 to 1530, 2020) realised continuous-time walks on directed graphs with single photons in linear optical circuits. Their abstract, as shown on the University of Western Australia repository page, reports that a node’s classical centrality correlates with its maximum probability in the walk, and uses this to demonstrate PageRank. That page does not give graph sizes or fidelities, so none are quoted here.",
        "Roy and coauthors proposed in 2013 (arXiv 1305.1766, Google in a Photonic Lattice) to run a stochastic quantum walk of correlated photons in an evanescently coupled waveguide lattice and read rankings from the stationary density matrix. The paper is a proposal: it reports no device and no simulated rankings.",
      ],
      table: {
        caption: "Hardware and proposals for quantum PageRank-type walks (authors’ reported values)",
        headers: ["Work", "Year", "Platform", "Graph size", "What it showed"],
        rows: [
          ["Roy et al., Google in a Photonic Lattice", "2013", "Waveguide lattice (proposal)", "Generic N, no instance", "An architecture only; no experiment, no numbers"],
          ["Wu et al., PT-symmetric walks on a directed graph", "2019", "Single photons, bulk linear optics", "3 and 4 vertices", "Quantum centrality matched PageRank on 3 vertices; split a 4-vertex classical tie"],
          ["Wang et al., Optica", "2020", "Single photons, linear optical circuits", "Not given on the page opened", "Maximum walk probability correlated with classical centrality; PageRank demonstrated"],
        ],
      },
      after: [
        "What these show: small directed-graph walks can be built and measured, including the non-unitary pieces that directedness forces on a continuous-time walk. What they do not show: any advantage, any graph that a laptop could not handle instantly, or the Szegedy-walk protocol this page computes.",
      ],
    },
    {
      heading: "Open questions and how to read a quantum PageRank headline",
      body: [
        "The deepest open question is what the quantum ranking is good for. Importance has no ground truth, so the claim that secondary hubs are highlighted is a statement about a new measure, not a measured improvement in search. We did not find, among the sources opened for this page, a test against a task with a known answer, such as predicting future links.",
        "A second question is whether any quantum PageRank can be computed faster on a quantum device than its classical simulation. For the Szegedy-walk version the authors chose classical simulability on purpose, and the 2014 review lists multi-particle walks as a way the picture might change. For the adiabatic version the open point is whether the gap behaviour seen in simulation holds for real web graphs, and how the graph would be loaded.",
        "A third is robustness. The 2013 paper conjectures that the quantum ranking is more sensitive to coordinated attacks on hubs, from graphs of 16 and 32 nodes; larger tests would settle it. Our test web adds a smaller practical point: averages over fewer than about 100 steps can still flip close pairs.",
      ],
      bullets: [
        "Ask which quantum PageRank is meant: the Szegedy-walk time average (a new ranking), the adiabatic state (the classical vector), or a continuous-time or open-system walk (another new ranking).",
        "Ask whether the result is a simulation. Nearly all quantum PageRank results are classical simulations; the experiments are three- and four-vertex photonic circuits.",
        "Check how the graph gets into the machine. Any claimed speedup that does not count loading the Google matrix, or reading out more than a few entries, is incomplete.",
      ],
    },
  ],
  refs: [
    { title: "Google in a Quantum Network (arXiv 1112.2079)", url: "https://arxiv.org/pdf/1112.2079", publisher: "arXiv 1112.2079, December 2011 (G. D. Paparo, M. A. Martin-Delgado); published in Scientific Reports 2, 444 (2012)", note: "Opened 25 December 2026. Full PDF checked for the definitions of |ψⱼ⟩, Π, U = S(2Π − 1), U², the initial state, I_q(Pᵢ, m), the time average and spread, the remark that Brin and Page chose α = 0.85, the 2N-dimensional dynamical subspace, the classical polynomial-time requirement, and the values in Tables I and II (for example page 6 at 0.047981 classically and 0.131345 averaged); the journal version was also opened on PubMed Central the same day." },
    { title: "Quantum Google in a Complex Network (Scientific Reports 3, 2773)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3790229", publisher: "Scientific Reports, 2013 (G. D. Paparo, M. Müller, F. Comellas, M. A. Martin-Delgado), full text on PubMed Central", note: "Opened 25 December 2026. Full text checked for the networks studied (scale-free 32 to 256 nodes, Erdős–Rényi, hierarchical, the www.epa.gov subgraph), secondary hubs, exponents 0.30 against 0.45, α-stability fidelity about 0.91, the attack conjecture and the statement that speedups are not the focus." },
    { title: "Quantum Google Algorithm: Construction and Application to Complex Networks", url: "https://arxiv.org/pdf/1409.3793", publisher: "arXiv (G. D. Paparo, M. Müller, F. Comellas, M. A. Martin-Delgado), review around 2014", note: "Opened 25 December 2026. Full PDF checked for the four-step protocol, the 2N subspace, the bound |λ₂| ≤ α, the 50 billion indexed pages background figure and the listed future directions." },
    { title: "Adiabatic quantum algorithm for search engine ranking", url: "https://arxiv.org/abs/1109.6546", publisher: "arXiv 1109.6546 (S. Garnerone, P. Zanardi, D. A. Lidar); Physical Review Letters 108, 230506 (2012)", note: "Opened 25 December 2026. Abstract page checked for the adiabatic preparation of a PageRank state, the numerically suggested polylogarithmic average scaling, the role of the out-degree distribution, the polynomial speedup for the top log(n) entries and the q-sampling claim." },
    { title: "Comparing classical and quantum PageRanks", url: "https://ar5iv.arxiv.org/html/1511.04823", publisher: "arXiv 1511.04823 (T. Loke, J. W. Tang, J. Rodriguez, M. Small, J. B. Wang), 2015, HTML full text on ar5iv", note: "Opened 25 December 2026. Full text checked for the three quantum measures (time-averaged, maximum-probability, open-system), the network ensembles of 32 to 512 nodes, α = 0.85, the averaging window of twice the mean oscillation period, which levels off at about 20 steps for hierarchical networks, and the claim that the time needed does not grow significantly with size." },
    { title: "Spectra of Quantized Walks and a √δε rule", url: "https://arxiv.org/abs/quant-ph/0401053", publisher: "arXiv quant-ph/0401053 (M. Szegedy), 2004", note: "Opened 25 December 2026. Abstract page checked for quantized bipartite walks, the spectrum of a product of two reflections, and the 1/√(δε) cost against the classical 1/(δε) for detecting marked elements." },
    { title: "The Anatomy of a Large-Scale Hypertextual Web Search Engine", url: "https://www2.math.upenn.edu/~kazdan/210/LectureNotes/Google/Brin-Page.html", publisher: "S. Brin and L. Page, Stanford University, 1998 (copy hosted on a University of Pennsylvania course page)", note: "Opened 25 December 2026. Checked the PageRank formula PR(A) = (1 − d) + d(…), the statement that d is usually set to 0.85, the random surfer description, 26 million pages in a few hours, and link maps of up to 518 million hyperlinks." },
    { title: "Google In A Photonic Lattice", url: "https://arxiv.org/pdf/1305.1766", publisher: "arXiv 1305.1766 (K. Roy, J. Liu, L. Luo, R. Srikanth, T. Mishra, B. Das, T. Srinivas), 2013", note: "Opened 25 December 2026. Full PDF checked that it is a proposal: a stochastic continuous-time walk of correlated photons in an evanescently coupled waveguide lattice, rankings read from the stationary density matrix, with no experiment and no simulated rankings reported." },
    { title: "Experimental parity-time symmetry quantum walks on a directed graph", url: "https://arxiv.org/pdf/1912.08411", publisher: "arXiv 1912.08411 (T. Wu, J. A. Izaac, Z.-X. Li, K. Wang, Z.-Z. Chen, S. Zhu, J. B. Wang, X.-S. Ma), 2019", note: "Opened 25 December 2026. Full PDF checked for the single-photon linear-optics setup, the loss-based non-unitary evolution, the three- and four-vertex directed graphs, the period-averaged centrality, the four-vertex tie broken by the walk and transmission of about 1.5% to 4.6%." },
    { title: "Experimental realization of continuous-time quantum walks on directed graphs and their application in PageRank", url: "https://research-repository.uwa.edu.au/en/publications/experimental-realization-of-continuous-time-quantum-walks-on-dire/", publisher: "Optica 7(11), 1524 to 1530, 2020 (K. Wang, Y. Shi, L. Xiao, J. Wang, Y. N. Joglekar, P. Xue), University of Western Australia repository page", note: "Opened 25 December 2026. Repository page checked for authors, journal details, single photons in linear optical circuits, the correlation between classical centrality and maximum walk probability, and the PageRank demonstration; the page gives no graph sizes or fidelities." },
  ],
};
