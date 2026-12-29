import type { DeepProfile } from "../deepTypes";

export const bhartiNisqAlgorithmsReview2022Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "How the review spends its 62 pages",
      body: [
        "A long review is easier to use once you know where its weight sits. The accepted manuscript that the American Physical Society hosts gives a page number for every top-level section. Subtracting consecutive start pages gives the length of each chapter. The table below does that arithmetic. The page numbers are the manuscript’s; the lengths and shares are computed for this page, and the published journal layout will differ.",
        "Two things stand out. The applications chapter is more than a third of the main text, longer than Sections II, III and IV combined (20 pages). And the theory of what limits NISQ algorithms, Section IV, gets four pages, the same as the introduction. The review is mainly a catalogue of what has been proposed and tried, with a compact account of why it might not work.",
      ],
      table: {
        caption: "Chapter lengths in the accepted manuscript of Bharti et al. (dated 26 November 2021). Start pages from its table of contents; lengths and shares computed for this page.",
        headers: ["Section", "Title", "Pages", "Length", "Share of 62 main-text pages"],
        rows: [
          ["I", "Introduction", "2–5", "4", "6.5%"],
          ["II", "Building blocks of variational quantum algorithms", "6–16", "11", "17.7%"],
          ["III", "Other NISQ approaches", "17–21", "5", "8.1%"],
          ["IV", "Theoretical challenges", "22–25", "4", "6.5%"],
          ["V", "Programming and maximizing NISQ utility", "26–34", "9", "14.5%"],
          ["VI", "Applications", "35–57", "23", "37.1%"],
          ["VII", "Benchmarking", "58–60", "3", "4.8%"],
          ["VIII", "Outlook", "61–63", "3", "4.8%"],
        ],
      },
      after: [
        "Section V splits into error mitigation (pages 26 to 31 in the manuscript), circuit compilation and software tools. The arXiv version also carries four appendices: tables of applications, software packages and external libraries; classical optimisation strategies; applications in finance (portfolio optimisation and fraud detection); and a definition of unitary t-designs.",
      ],
    },
    {
      heading: "A hardware word and a calendar word: NISQ versus near-term",
      body: [
        "The review’s most quoted conceptual move is in Section I.C. Bharti and colleagues write that NISQ is a definition focused on hardware that does not by itself imply anything about time. It says the qubits are not protected by error correction, so circuit depth is limited by noise. Near-term, in contrast, refers to hardware expected in the next few years, and says nothing about whether error correction is present.",
        "The distinction matters because the two words drift apart. Preskill’s 2018 paper tied NISQ to roughly 50 to 100 qubits; the Bharti abstract already speaks of hundreds of noisy qubits, and its introduction of devices with on the order of 100 physical qubits. Under the hardware definition, a 1,000-qubit chip with no error correction is still NISQ. A machine with a handful of logical qubits protected by a small code is near-term but not NISQ. Papers that say “NISQ” when they mean “now” blur exactly the case the field moved into after 2023, where small error-corrected demonstrations and large uncorrected chips coexist.",
        "The introduction also gives readers from chemistry and machine learning a short guide to complexity classes: P, NP, the polynomial hierarchy, BPP, BQP, PSPACE, EXPTIME and QMA. The point is practical. Claims of quantum advantage for sampling tasks, such as the Sycamore and Jiuzhang experiments the review cites, rest on complexity arguments about the polynomial hierarchy, while claims for chemistry or optimisation rest on comparisons with specific classical algorithms. Having the classes defined up front lets the later chapters say which kind of claim each application makes.",
      ],
    },
    {
      heading: "The four building blocks, traced through QAOA on a cube",
      body: [
        "Section II defines a variational algorithm by four components. To see why the split is useful, here is QAOA for Max-Cut run through it on a small graph chosen for this page: the cube graph, whose 8 vertices are the corners of a cube and whose 12 edges are the cube’s edges. Every vertex has 3 neighbours, so the graph is 3-regular. It is bipartite, so a cut through all 12 edges exists; a brute-force check over all 256 colourings, done for this page, confirms a maximum cut of 12.",
      ],
      bullets: [
        "Objective function. Each edge (i, j) contributes (1 − ZᵢZⱼ)/2, which is 1 when the two vertices fall on opposite sides and 0 otherwise. The cost C is the sum over 12 edges, so it takes values from 0 to 12. In the review’s language this is an objective written as a weighted sum of Pauli strings, here 12 two-qubit ZZ strings plus a constant.",
        "Parameterised circuit. QAOA is listed in Section II.B.1 as a problem-inspired ansatz: start in the uniform superposition, then alternate e^(−iγC) and a mixer e^(−iβB) with B a sum of X on every qubit, p times. With p = 1 there are two parameters, γ and β.",
        "Measurement. All twelve ZZ strings commute and are diagonal in the computational basis, so one measurement setting gives every term at once. This is the best case for the grouping methods the review discusses. A molecular Hamiltonian, by contrast, has many non-commuting Pauli strings and needs many settings; finding the fewest groups is the minimum clique cover problem, which the review notes is NP-hard.",
        "Shots. The cost per shot lies between 0 and 12. Hoeffding’s inequality, which the review uses to bound sampling cost, says that estimating the mean of a quantity with range R to within t with 95% confidence needs N = R² ln(40)/(2t²) shots. For R = 12 and t = 0.1 that is about 26,560 shots per parameter setting (computed for this page). A variance-based estimate would be smaller; the Hoeffding figure is a guarantee, not a typical count.",
        "Classical optimiser. With two parameters, a grid search or a gradient-free method from Section II.D (sequential minimal optimisation, Nelder-Mead) is enough. With p layers there are 2p parameters, and each gradient component by the parameter-shift rule costs two more circuit evaluations, each with its own shot budget.",
      ],
      after: [
        "Section IV.D of the review covers theoretical guarantees for QAOA. The best known is from the original paper: Farhi, Goldstone and Gutmann state in their 2014 abstract that at p = 1 on 3-regular graphs the algorithm always finds a cut at least 0.6924 times the optimum. For the cube that guarantee is 0.6924 × 12 ≈ 8.31 edges in expectation (computed for this page). It is a floor, not a forecast: classical algorithms do better on this graph, which a two-colouring finds in linear time. The trace shows the review’s point that each block carries its own cost and its own failure mode, and that a demonstration can succeed on all four while showing no advantage.",
      ],
    },
    {
      heading: "Worked example: a depth budget from the review’s own gate fidelities",
      body: [
        "The review quotes Sycamore’s average gate fidelities, 99.85% for one-qubit gates and 99.64% for two-qubit gates, that is errors of 0.15% and 0.36%. A rough way to see what such numbers allow is to multiply fidelities. Take a 20-qubit circuit in which each layer applies one one-qubit gate to every qubit and ten two-qubit gates on disjoint pairs. If errors are independent and every error ruins the output, the probability that a layer runs cleanly is 0.9985²⁰ × 0.9964¹⁰ ≈ 0.9361, and the probability that d layers run cleanly is that number to the power d.",
        "This is an illustration, not a model of Sycamore: it ignores readout error, crosstalk and idle errors, and it treats any error as fatal, which overstates the damage for some observables. But it gives the right order of magnitude for the question the review keeps returning to: how deep can a circuit go before its output is mostly noise? The table below repeats the calculation for two lower error rates chosen as illustrations.",
      ],
      table: {
        caption: "Clean-run probability for a 20-qubit circuit with 20 one-qubit and 10 two-qubit gates per layer. Row one uses the gate fidelities quoted in the review; rows two and three are illustrative error rates. Computed for this page.",
        headers: ["Error rates (one-qubit, two-qubit)", "Per layer", "After 10 layers", "After 50 layers", "After 100 layers", "Layers until 0.5", "Layers until 0.1"],
        rows: [
          ["0.15%, 0.36% (as quoted for Sycamore)", "0.93605", "0.516", "0.037", "0.001", "10.5", "34.8"],
          ["0.05%, 0.10% (illustration)", "0.98019", "0.819", "0.368", "0.135", "34.6", "115.1"],
          ["0.005%, 0.01% (illustration)", "0.99800", "0.980", "0.905", "0.819", "346.6", "1151.2"],
        ],
      },
      after: [
        "Two lessons follow. First, depth and width trade against each other: doubling the qubits at fixed error rates halves the number of layers before the clean-run probability reaches one half. Second, the depth budget scales inversely with the error rate. A tenfold cut in the error rate gives roughly ten times the depth, which is why the review’s outlook treats lower gate errors, and eventually error correction, as the condition for running the deeper circuits that many of its applications would need.",
        "The total error λ, the sum of all gate error rates in the circuit, is the useful summary. In the first row each layer contributes λ ≈ 0.066, and the clean-run probability is close to e^(−λ). The next section shows that the same λ sets the price of probabilistic error cancellation.",
      ],
    },
    {
      heading: "Worked example: what probabilistic error cancellation costs as λ grows",
      body: [
        "Section V.A of the review covers probabilistic error cancellation (PEC), introduced by Temme, Bravyi and Gambetta in 2017. Their abstract describes it as resampling randomised circuits according to a quasi-probability distribution so that errors cancel on average. The idea is to write the inverse of each noisy gate’s error as a combination of operations the device can run, some with negative weights. Running those operations at random and flipping the sign of the result when a negative-weight term is drawn gives an unbiased estimate of the noiseless value. The price is a factor γ ≥ 1, the sum of the absolute values of the weights, and the number of shots grows with γ².",
        "Here is the calculation for the simplest case, done for this page. Suppose every two-qubit gate is followed by two-qubit depolarising noise with error probability p: with probability 1 − p nothing happens, and with probability p one of the 15 non-identity two-qubit Pauli operators is applied, each equally likely. Every non-identity Pauli observable then shrinks by the factor f = 1 − 16p/15. The inverse map multiplies those observables by 1/f. It can be written as a·(do nothing) + b·(apply a random Pauli, summed over the 15), with a = 1/f − (1 − f)/(16f) and b = −(1 − f)/(16f). The cost per gate is γ = |a| + 15|b| = (1 + 14p/15)/(1 − 16p/15). We checked this against a direct inversion of the 16 × 16 Pauli transfer matrix in NumPy for p = 0.0036, 0.01 and 0.05; the two agree.",
        "Put in the review’s Sycamore two-qubit error, p = 0.0036. Then f = 0.99616, a ≈ 1.003614, b ≈ −0.000241 and γ ≈ 1.007228. In practice the sampler leaves the gate alone with probability a/γ ≈ 0.996412 and inserts one of the 15 Paulis with total probability ≈ 0.003588, and every insertion flips the sign of that shot’s contribution. For small p, γ ≈ 1 + 2p, so the total over G gates is about e^(2λ) and the shot overhead γ² about e^(4λ), where λ = Gp. Put differently, the overhead is close to the fourth power of one over the circuit’s two-qubit fidelity product. The table applies this to the 20-qubit circuit of the previous section, mitigating only the two-qubit gates.",
        "The baseline is the number of shots needed without mitigation. Hoeffding’s inequality for a quantity between −1 and +1, to within 0.01 at 95% confidence, gives 2 ln(40)/0.01² ≈ 73,778 shots. PEC multiplies that by γ².",
      ],
      table: {
        caption: "PEC cost for the illustrative 20-qubit circuit at two-qubit depolarising error p = 0.0036 (10 two-qubit gates per layer; one-qubit gates assumed perfect). Shots for ±0.01 at 95% confidence by Hoeffding’s bound. Computed for this page.",
        headers: ["Layers", "Two-qubit gates", "Total error λ", "γ for the circuit", "Shot overhead γ²", "Shots needed", "(Fidelity product)⁻⁴"],
        rows: [
          ["5", "50", "0.18", "1.433", "2.055", "1.52 × 10⁵", "2.06"],
          ["10", "100", "0.36", "2.055", "4.222", "3.12 × 10⁵", "4.23"],
          ["20", "200", "0.72", "4.222", "17.83", "1.32 × 10⁶", "17.9"],
          ["40", "400", "1.44", "17.83", "317.8", "2.34 × 10⁷", "321"],
          ["80", "800", "2.88", "317.8", "1.01 × 10⁵", "7.45 × 10⁹", "1.03 × 10⁵"],
        ],
      },
      code: {
        caption: "The PEC cost table above. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (this listing uses only the standard library).",
        lines: [
          "import math",
          "def gamma(p):  # two-qubit depolarising error p: cost of its exact inverse",
          "    f = 1 - 16 * p / 15          # how much every non-identity Pauli shrinks",
          "    return (1 + 14 * p / 15) / f",
          "p, delta = 0.0036, 0.01",
          "n_raw = 2 * math.log(40) / delta**2   # Hoeffding, 95% confidence, |O| <= 1",
          "print(f\"gamma per gate = {gamma(p):.6f}, raw shots = {n_raw:,.0f}\")",
          "for layers in (5, 10, 20, 40, 80):",
          "    gates = 10 * layers",
          "    g2 = gamma(p) ** (2 * gates)",
          "    print(f\"{layers:3d} layers  gates {gates:4d}  gamma^2 {g2:10.4g}  shots {n_raw*g2:10.3g}\")",
          "# output:",
          "# gamma per gate = 1.007228, raw shots = 73,778",
          "#   5 layers  gates   50  gamma^2      2.055  shots   1.52e+05",
          "#  20 layers  gates  200  gamma^2      17.83  shots   1.32e+06",
          "#  80 layers  gates  800  gamma^2   1.01e+05  shots   7.45e+09",
        ],
      },
      after: [
        "Up to λ ≈ 1 the overhead is a modest factor and PEC is a reasonable trade. Past λ ≈ 3 it is out of reach: 7.45 × 10⁹ shots at an assumed 3,000 shots per second is about 29 days of machine time for one expectation value (computed for this page). Only λ matters, not how it is reached. IBM’s 2023 utility circuits had 2,880 CNOT gates. At an assumed 0.1% error per CNOT, λ = 2.88 and γ² ≈ 1.0 × 10⁵, the same as the 80-layer row; at an assumed 0.2%, γ² ≈ 1.0 × 10¹⁰; at an assumed 1%, γ² ≈ 1.2 × 10⁵⁰ (illustrative error rates, not IBM’s measured ones; computed for this page). This is one reason that experiment used zero-noise extrapolation with amplified noise rather than full cancellation. The site’s probabilistic error cancellation page traces a single layer in detail.",
      ],
    },
    {
      heading: "Bharti and Cerezo side by side",
      body: [
        "Readers often ask which of the two 2021 reviews to read. They were posted 36 days apart, and overlap on variational methods. The table compares what can be checked from their arXiv pages, the Bharti full text and the Bharti accepted manuscript. For Cerezo and colleagues we opened only the abstract page, so its scope here is as its abstract states it.",
      ],
      table: {
        caption: "The two reviews compared. Bharti entries from its arXiv page, full text and accepted manuscript; Cerezo entries from its arXiv abstract page. Page counts computed for this page.",
        headers: ["Aspect", "Bharti et al.", "Cerezo et al."],
        rows: [
          ["Authors", "14", "11"],
          ["First arXiv version", "21 January 2021", "16 December 2020"],
          ["Journal", "Reviews of Modern Physics 94, 015004 (2022)", "Nature Reviews Physics 3, 625–644 (2021)"],
          ["Length", "62 main-text pages in the accepted manuscript, plus references and (on arXiv) appendices", "20 journal pages including references"],
          ["Stated scope", "Algorithms and paradigms for NISQ hardware, applications, benchmarking and software", "Variational algorithms: their parts, challenges of trainability, accuracy and efficiency, and prospects for advantage"],
          ["Non-variational paradigms", "Own chapter: annealing, Gaussian boson sampling, analog and digital-analog simulation, iterative quantum-assisted eigensolver", "Not named in the abstract"],
          ["Benchmarking and software", "Own sections: randomised benchmarking, quantum volume, cross-entropy benchmarking; software tables", "Not named in the abstract"],
        ],
      },
      after: [
        "For a first pass on variational algorithms and why they are hard to train, the shorter Cerezo review is the quicker read; the site’s summary of it is linked below. For a reference that also covers the non-variational routes, the engineering layer of compilation and benchmarking, and a long index of applications, Bharti and colleagues is the one to keep open.",
      ],
    },
    {
      heading: "The review’s neighbours, before and after",
      body: [
        "The review sits between the papers that defined NISQ computing and those that tested it at scale. The table lists the ones this page relies on, with what each reported. All entries come from the pages listed in the references; values are the authors’ own.",
      ],
      table: {
        caption: "Papers around the Bharti review. Numbers are the authors’ reported values as given on the pages opened for this page.",
        headers: ["Year", "Authors", "What they reported", "Where"],
        rows: [
          ["2014", "Farhi, Goldstone, Gutmann", "QAOA; at p = 1 on 3-regular graphs, a cut at least 0.6924 of the optimum", "arXiv 1411.4028"],
          ["2017", "Temme, Bravyi, Gambetta", "Zero-noise extrapolation and quasi-probability resampling, with no extra qubits", "Physical Review Letters"],
          ["2018", "Preskill", "NISQ named; 50–100 qubits may beat classical computers on some tasks; noise limits circuit size", "Quantum 2, 79"],
          ["2018", "Endo, Benjamin, Li", "Practical mitigation with imperfect noise knowledge; simulations up to 19 qubits", "Physical Review X"],
          ["2018", "McClean et al.", "Barren plateaus: chance of a non-zero gradient exponentially small in qubit number", "Nature Communications 9, 4812"],
          ["2021", "Cerezo et al.", "Review of variational quantum algorithms", "Nature Reviews Physics 3, 625–644"],
          ["2023", "Kim et al. (IBM)", "127-qubit Eagle, up to 60 layers and 2,880 CNOTs, zero-noise extrapolation with probabilistic error amplification", "Nature 618, 500–505"],
          ["2023–24", "Tindall, Fishman, Stoudenmire, Sels", "Tensor-network simulation of the same kicked Ising circuits, described as more accurate than the quantum data", "PRX Quantum 5, 010308"],
          ["2023", "Cai et al.", "Review of quantum error mitigation: methods, demonstrations, choice by noise type, prospects", "Reviews of Modern Physics 95, 045005"],
          ["2024", "Quek et al.", "Worst-case superpolynomial sample cost for mitigation even at shallow depth", "Nature Physics (DOI 10.1038/s41567-024-02536-7)"],
        ],
      },
      after: [
        "Read in this order, the sequence shows the NISQ programme being tested. The Bharti review assembled the toolkit. IBM’s 2023 experiment pushed mitigated circuits to a scale where exact simulation fails. The classical response showed that approximate simulation had not failed. The 2024 bounds explained why this was not an accident: for generic noisy circuits, mitigation costs eventually grow faster than any polynomial, so the window in which a mitigated, uncorrected device beats classical methods is narrow and has to be found problem by problem.",
      ],
    },
    {
      heading: "Common misreadings, and the questions the review left open",
      body: [
        "Because the review is cited so often as a general reference, it is sometimes credited with claims it does not make. The list below sets out the most common ones against what the text says.",
      ],
      bullets: [
        "“NISQ means 50 to 100 qubits.” The review defines NISQ by the absence of error correction, not by a count, and its own abstract speaks of hundreds of noisy qubits.",
        "“The review shows that VQE or QAOA gives a quantum advantage.” It does not. It surveys proposals and small demonstrations, and lists whether useful advantage is possible as open.",
        "“Barren plateaus rule out variational algorithms.” The review presents them as a serious obstacle with partial remedies, among them local cost functions and layer-by-layer training, and links trainability to the choice of cost function and ansatz.",
        "“Error mitigation is a cheap stand-in for error correction.” The review treats mitigation as a way to stretch noisy devices. The worked example above and the 2024 bounds of Quek and colleagues show that its cost grows exponentially with the total error.",
        "“Utility and advantage are the same thing.” IBM’s 2023 paper claimed evidence of utility, accurate results beyond brute-force simulation, not advantage, and classical simulations soon matched it.",
      ],
      after: [
        "The open questions the review set out are still open in late 2026, though their framing has shifted. Is there a natural problem where a mitigated NISQ circuit beats the best classical method by a margin that survives better classical algorithms? Can ansätze be both expressive enough to reach the answer and trainable, given that the review’s own Section IV links high expressibility to barren plateaus? Where exactly does mitigation stop paying, for realistic rather than worst-case noise? And how should the variational toolkit be reused on early fault-tolerant machines, where a few logical qubits are protected but not many? The review supplies the vocabulary for all four; the answers are coming from work published after it.",
      ],
    },
  ],
  refs: [
    { title: "Noisy intermediate-scale quantum (NISQ) algorithms (arXiv 2101.08448)", url: "https://arxiv.org/abs/2101.08448", publisher: "arXiv", note: "Opened 29 December 2026. Checked title, all 14 authors, first version 21 January 2021, v2 6 October 2021, DOI 10.1103/RevModPhys.94.015004 and the abstract’s scope. Also opened the full text at arxiv.org/pdf/2101.08448: read the table of contents, affiliations, Sections I to III and the start of Section IV (barren plateaus, expressibility), including the Sycamore and Jiuzhang figures, the NISQ versus near-term definitions, measurement methods and optimiser lists. The returned text stopped at Section IV.B, so later chapters are described from the contents list." },
    { title: "Noisy intermediate-scale quantum algorithms (accepted manuscript)", url: "https://link.aps.org/accepted/10.1103/RevModPhys.94.015004", publisher: "American Physical Society", note: "Opened 29 December 2026. Checked the published title, Reviews of Modern Physics 94, 015004, publication on 15 February 2022, manuscript date 26 November 2021, and the start page of each top-level section used for the chapter-length table." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "arXiv (Quantum 2, 79, 2018)", note: "Opened 29 December 2026. Checked author (Preskill), journal reference, submission 2 January 2018, and the abstract’s statements that 50–100 qubit devices may beat classical computers on some tasks and that gate noise limits circuit size." },
    { title: "Variational Quantum Algorithms", url: "https://arxiv.org/abs/2012.09265", publisher: "arXiv (Nature Reviews Physics 3, 625–644, 2021)", note: "Opened 29 December 2026. Checked the 11 authors, first version 16 December 2020, journal reference and the abstract’s scope (building blocks, trainability, accuracy, efficiency, prospects for advantage) used in the comparison table." },
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/abs/1612.02058", publisher: "arXiv (Physical Review Letters)", note: "Opened 29 December 2026. Checked authors Temme, Bravyi and Gambetta, DOI 10.1103/PhysRevLett.119.180509, and the abstract’s two methods: Richardson extrapolation to zero noise and quasi-probability resampling of randomised circuits, both without extra qubits." },
    { title: "Practical Quantum Error Mitigation for Near-Future Applications", url: "https://arxiv.org/abs/1712.09271", publisher: "arXiv (Physical Review X)", note: "Opened 29 December 2026. Checked authors Endo, Benjamin and Li, DOI 10.1103/PhysRevX.8.031027, and the abstract’s points on imperfect error-model knowledge, an exponential extrapolation variant and numerical tests of up to 19 qubits." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv (Nature Communications 9, 4812, 2018)", note: "Opened 29 December 2026. Checked authors, journal reference and the abstract’s statement that the chance of a non-zero gradient becomes exponentially small in the number of qubits, linked to the 2-design property." },
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "arXiv", note: "Opened 29 December 2026. Checked authors Farhi, Goldstone and Gutmann, submission 14 November 2014, and the abstract’s p = 1 guarantee of at least 0.6924 of the optimal cut on 3-regular graphs, used in the cube-graph example." },
    { title: "Evidence for the utility of quantum computing before fault tolerance", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970", publisher: "Nature 618, 500–505 (2023), via PubMed Central", note: "Opened 29 December 2026. Checked authors (Kim, Eddins and colleagues at IBM), the 127-qubit Eagle processor, up to 60 layers and 2,880 CNOT gates, zero-noise extrapolation with probabilistic error amplification and a sparse Pauli–Lindblad noise model, and the authors’ utility claim." },
    { title: "Efficient tensor network simulation of IBM’s Eagle kicked Ising experiment", url: "https://arxiv.org/abs/2306.14887", publisher: "arXiv (PRX Quantum 5, 010308)", note: "Opened 29 December 2026. Checked authors Tindall, Fishman, Stoudenmire and Sels, submission 26 June 2023, DOI and the abstract’s claim of a belief-propagation tensor-network simulation more accurate than the quantum processor’s results." },
    { title: "Quantum Error Mitigation", url: "https://arxiv.org/abs/2210.00921", publisher: "arXiv (Reviews of Modern Physics 95, 045005)", note: "Opened 29 December 2026. Checked authors Cai, Babbush, Benjamin, Endo, Huggins, Li, McClean and O’Brien, DOI 10.1103/RevModPhys.95.045005 and the abstract’s coverage: methods, hardware demonstrations, choosing a method by noise type, open problems and prospects for advantage." },
    { title: "Exponentially tighter bounds on limitations of quantum error mitigation", url: "https://arxiv.org/abs/2210.11505", publisher: "arXiv (Nature Physics, 2024)", note: "Opened 29 December 2026. Checked authors Quek, Stilck França, Khatri, Meyer and Eisert, first version 20 October 2022, DOI 10.1038/s41567-024-02536-7, and the abstract’s worst-case superpolynomial sample requirement at shallow depth and earlier onset of noise-induced scrambling." },
  ],
};
