import type { DeepProfile } from "../deepTypes";

export const congChoiLukinQuantumConvolutionalNetworks2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The four claims, stated precisely",
      body: [
        "The paper makes four separate claims, and later work has treated them very differently, so it helps to keep them apart. First, an architectural claim: a circuit made of translation-invariant convolution layers, measurement-controlled pooling layers and one fully connected unitary can classify N-qubit quantum states with O(log N) trainable parameters. Second, an existence claim: for the cluster-state SPT phase there is an explicit QCNN, built from controlled-phase and X-controlled Toffoli gates, that recognises the phase, and it is the inverse of a MERA circuit with error correction added. Third, a performance claim: that circuit needs fewer copies of the input state than string order parameters, with a gap that grows with depth in the simulations. Fourth, an application claim: the same layout, trained, gives a nine-qubit code that beats the Shor code under some noise models.",
        "The first two are constructions and hold by definition once the circuit is written down. The third is numerical, on 135 spins with depths 1 to 4, and compares against one specific baseline. The fourth is numerical on nine qubits. None of the four says that a QCNN beats every classical method, and the authors do not say so either. Their abstract frames the model as practical for near-term devices because of its small parameter count, not because of a proven speed-up.",
      ],
      bullets: [
        "Constructed: the layer definitions, the O(log N) parameter count, the exact cluster-phase QCNN and its MERA reading.",
        "Simulated, noiseless: the phase diagram from the exact QCNN (N = 135 and N = 45), the trained 15-qubit network, the nine-qubit code.",
        "Estimated: Rydberg-atom feasibility of a depth-4 QCNN on about 100 atoms.",
        "Not claimed: an asymptotic quantum advantage, noise tolerance of the QCNN gates themselves, or performance on classical data.",
      ],
    },
    {
      heading: "What a string order sees in the cluster state",
      body: [
        "The cluster state on a ring of N qubits is the unique state with Kᵢ = Zᵢ₋₁XᵢZᵢ₊₁ equal to +1 for every site i. These Kᵢ are its stabilisers. Multiply the stabilisers centred on sites 1, 3, 5, …: every Z on an even site appears twice and cancels, leaving a string Z₀X₁X₃…X₂ₘ₋₁Z₂ₘ. That is the string order parameter the paper and its follow-ups use. In the pure cluster state every such string has expectation exactly +1, whatever its length.",
        "To see why strings are sensitive to some errors and not others, we computed for this page what a single Pauli error does to the cluster state on a 12-site ring. An X on site i anticommutes with the Z inside Kᵢ₋₁ and Kᵢ₊₁, so it flips two neighbouring stabilisers. A Z on site i anticommutes only with the X inside Kᵢ, so it flips one. A string is a product of consecutive odd-centred stabilisers, so an X on an even site inside the string flips two of its factors and leaves the product unchanged. A Z on an odd site inside the string flips one factor and reverses the sign of the whole string.",
      ],
      table: {
        caption: "Expectation of the string Z₀X₁X₃…Z₂ₘ in a 12-site cluster ring with one Pauli error applied, by exact state-vector calculation for this page (Python 3.13, NumPy 2.5.3, SciPy 1.18.1).",
        headers: ["Error", "Length 3 (Z₀X₁Z₂)", "Length 5", "Length 7", "Length 9"],
        rows: [
          ["None", "+1", "+1", "+1", "+1"],
          ["X on site 2", "−1", "+1", "+1", "+1"],
          ["Z on site 3", "+1", "−1", "−1", "−1"],
          ["X on site 0 (string end)", "−1", "−1", "−1", "−1"],
        ],
      },
      after: [
        "Two consequences follow. A Z error anywhere inside a long string ruins it, so under independent Z errors with probability p on each qubit a string with m X factors has expectation (1 − 2p)^m, which we confirmed by summing over all 4,096 error patterns on 12 qubits: 0.512 for m = 3 and p = 0.1. Longer strings are therefore noisier probes even of a perfect SPT state. And an interior X error is invisible to the string but visible to the individual stabilisers, as a pair of flipped neighbours. That pattern of syndromes is what the pooling layers of the exact QCNN are built to read and correct; the authors note that a single X error on a cluster state is detected and corrected in the first pooling layer.",
      ],
    },
    {
      heading: "Worked example: string order on a 16-site ring across the h₂ = 0.423 boundary",
      body: [
        "The paper’s phase boundary at h₁ = 0.5J comes from infinite-size DMRG. Small exact calculations cannot reproduce a sharp transition, but they can show the behaviour that makes string order a phase indicator: inside the SPT phase the string expectation saturates as the string gets longer, and outside it keeps decaying. We computed this for this page by exact diagonalisation of H = −Σ Zᵢ₋₁XᵢZᵢ₊₁ − h₁ Σ Xᵢ − h₂ Σ XᵢXᵢ₊₁ with J = 1 on a ring of 16 spins (65,536 amplitudes), at h₁ = 0.5.",
        "A ring is used so that the ground state is unique: on an open chain with only bulk terms, the cluster point has a fourfold-degenerate ground state from the free edges (we found energy −6 four times on 8 sites). A ring has its own catch, which we found while checking. The product of all odd-centred stabilisers on a ring equals the symmetry operator X₁X₃…, which has expectation exactly +1 in the ground state (we checked both symmetry generators). So a string covering m of the M = N/2 odd-centred stabilisers has the same expectation as the complementary string covering M − m. On 12 sites at h₂ = 0.6 the five possible lengths gave 0.4114, 0.2735, 0.2390, 0.2735, 0.4114. Only strings up to about half the ring are informative, which is why the table stops at length 9 on 16 sites.",
      ],
      table: {
        caption: "String order on a 16-site ring at h₁ = 0.5, J = 1, exact ground states computed for this page on 30 December 2026 (Python 3.13, NumPy 2.5.3, SciPy 1.18.1). The paper reports the infinite-chain transition at h₂ = 0.423.",
        headers: ["h₂", "Length 3", "Length 5", "Length 7", "Length 9", "Ratio length 9 / length 5"],
        rows: [
          ["0.0", "0.9336", "0.9301", "0.9297", "0.9296", "0.999"],
          ["0.2", "0.8802", "0.8677", "0.8646", "0.8640", "0.996"],
          ["0.3", "0.8146", "0.7847", "0.7749", "0.7724", "0.984"],
          ["0.4", "0.6775", "0.6032", "0.5737", "0.5653", "0.937"],
          ["0.5", "0.5017", "0.3706", "0.3157", "0.2999", "0.809"],
          ["0.6", "0.3878", "0.2302", "0.1668", "0.1489", "0.647"],
          ["0.8", "0.2789", "0.1189", "0.0632", "0.0488", "0.411"],
          ["1.0", "0.2230", "0.0754", "0.0313", "0.0210", "0.279"],
        ],
      },
      after: [
        "Read across a row. At h₂ ≤ 0.3 the strings barely change between length 5 and length 9, which is what a finite string order looks like. Past the reported boundary the ratio drops quickly: 0.81 at h₂ = 0.5, 0.41 at h₂ = 0.8. The length-3 column is a single stabiliser and stays well above zero even at h₂ = 1.0, so a short string cannot tell the phases apart; only the trend with length can.",
        "Chain size points the same way. At h₂ = 0.3 the length-7 string grows from 0.7557 on 12 sites to 0.7654 on 14 and 0.7749 on 16; at h₂ = 0.6 it falls from 0.2390 to 0.1944 to 0.1668. Growth with N in the SPT region and decay outside it is consistent with the reported boundary lying between 0.3 and 0.6, but 16 sites cannot locate it more precisely, and we make no estimate of the critical value ourselves.",
        "The cost side is where the paper’s argument starts. Each shot gives a string value of ±1, so resolving the sign of a mean μ with 95% confidence needs roughly 1.96²(1 − μ²)/μ² shots in the normal approximation. For the length-9 string that is 9 shots at h₂ = 0.4 but 170 at h₂ = 0.6 and 1,610 at h₂ = 0.8, while the length-5 string needs 69 and 268 at the last two points. The long string is the better phase witness and the more expensive one to measure. The QCNN’s answer is to combine many strings and correct errors before reading one bit.",
      ],
    },
    {
      heading: "A check on the training line: the h₂ = 0 model is self-dual",
      body: [
        "Cong and co-authors trained on h₂ = 0 because the model is exactly solvable there. There is also a short symmetry argument, which we checked for this page, for where the transition on that line sits. Apply a controlled-Z gate to every neighbouring pair of the ring. That unitary maps each Xᵢ to Zᵢ₋₁XᵢZᵢ₊₁ and each cluster term back to Xᵢ. So H(h₁) = −Σ ZXZ − h₁ Σ X becomes −Σ X − h₁ Σ ZXZ, which equals h₁ times H(1/h₁). The spectrum at h₁ is the spectrum at 1/h₁ scaled by h₁, and a single transition on this line must then sit at the self-dual point h₁ = 1.",
        "Numerically, on a 12-site ring the six lowest levels at h₁ = 0.5 and at h₁ = 0.8 matched h₁ times the levels at 1/h₁ to within 10⁻¹³. The finite-size gap minimum, searched in steps of 0.05, was at h₁ = 0.90 for 8 sites (gap 0.774) and at 0.95 for 10, 12 and 14 sites (gaps 0.623, 0.520 and 0.447), closing as the chain grows and moving toward 1. This is why a QCNN trained on h₁ ∈ [0, 2] with h₂ = 0 sees both sides of a transition, while the boundary at h₂ = 0.423 that it must later find lies entirely off its training data. The duality does not survive h₂ ≠ 0, because the image of XᵢXᵢ₊₁ is a six-site operator.",
      ],
    },
    {
      heading: "Worked example: correcting before multiplying",
      body: [
        "The key idea of the exact QCNN is that pooling reads stabiliser outcomes as error syndromes and corrects before the final measurement, which the authors express as a multiscale string order: a weighted sum of products of many strings. A toy version shows why this helps. All odd-centred stabilisers K₁, K₃, K₅, … can be read in one shot by measuring X on odd sites and Z on even sites, then multiplying the right bits. Herrmann and co-authors’ seven-qubit experiment likewise measured once and then applied a Boolean function to the bits.",
        "Take the perfect cluster state, apply independent X errors with probability pₓ and Z errors with probability p_z on every qubit, and read the three stabilisers on sites 1 to 7. Compare two ways of turning the three ±1 outcomes into one bit. The string is their product, Z₀X₁X₃X₅Z₆ in the earlier labelling. A majority vote takes the sign of their sum. Both give +1 on the error-free state. We summed exactly over all 16,384 Pauli error patterns on the seven qubits.",
      ],
      table: {
        caption: "Mean output on a noisy cluster state for three ways of reading stabilisers K at three sites, exact sums over error patterns computed for this page on 30 December 2026 (Python 3.13, NumPy 2.5.3). Shots are the normal-approximation count for 95% confidence in the sign, rounded up. Error rates are illustrations.",
        headers: ["pₓ", "p_z", "One stabiliser", "Product (string)", "Majority of three", "Shots, string", "Shots, majority"],
        rows: [
          ["0", "0.05", "0.900", "0.729", "0.986", "4", "1"],
          ["0", "0.10", "0.800", "0.512", "0.944", "11", "1"],
          ["0.05", "0", "0.810", "0.810", "0.810", "3", "3"],
          ["0.10", "0", "0.640", "0.640", "0.640", "6", "6"],
          ["0.05", "0.05", "0.729", "0.590", "0.798", "8", "3"],
          ["0.10", "0.10", "0.512", "0.328", "0.604", "32", "7"],
        ],
      },
      code: {
        caption: "Exact sum over Pauli errors for the string and the majority vote. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import itertools, numpy as np",
          "def flips(pat):  # K2, K4, K6 on sites 1..7, K_c = Z_(c-1) X_c Z_(c+1)",
          "    out = []",
          "    for c in (2, 4, 6):",
          "        s = 0",
          "        for site, P in zip(range(1, 8), pat):",
          "            if site == c and P in \"YZ\": s ^= 1",
          "            if site in (c - 1, c + 1) and P in \"XY\": s ^= 1",
          "        out.append(1 - 2 * s)",
          "    return out",
          "def scores(px, pz):",
          "    prod = maj = 0.0",
          "    for pat in itertools.product(\"IXYZ\", repeat=7):",
          "        pr = np.prod([(px if P in \"XY\" else 1 - px) * (pz if P in \"YZ\" else 1 - pz) for P in pat])",
          "        v = flips(pat)",
          "        prod += pr * np.prod(v)",
          "        maj += pr * np.sign(sum(v))",
          "    return round(float(prod), 4), round(float(maj), 4)",
          "for px, pz in [(0, 0.1), (0.1, 0), (0.1, 0.1)]:",
          "    print(px, pz, scores(px, pz))",
          "# output: 0 0.1 (0.512, 0.944) | 0.1 0 (0.64, 0.64) | 0.1 0.1 (0.3277, 0.6042)",
        ],
      },
      after: [
        "The code above labels the three stabilisers by their centres 2, 4 and 6 on sites 1 to 7; it is the same calculation as the table with the sites shifted by one. Under Z noise the majority vote wins clearly: at p_z = 0.1 its mean is 0.944 against 0.512 for the string, so about 1 shot instead of 11. Under X noise the two are identical in this example: both equal (1 − 2pₓ)², which we confirmed at pₓ = 0.02, 0.05, 0.1, 0.2 and 0.3. Interior X errors flip two neighbouring stabilisers at once; the product ignores such pairs but is flipped by errors on the two end qubits, while the majority vote is wrong whenever a pair lands inside the three.",
        "Neither rule is the QCNN, and the majority vote on its own would be a poor phase classifier, because it also amplifies the positive stabiliser values of the paramagnet seen in the length-3 column above. What the toy shows is the design principle. A good readout has to know which syndrome patterns an error produces, treat isolated flips (Z errors) and neighbouring pairs (X errors) differently, and combine information from several length scales. The paper’s exact QCNN does this layer by layer with phase-flip corrections after each pooling step, and the authors’ multiscale string order is the resulting observable. Herrmann and co-authors’ Boolean post-processing on seven qubits is a hand-picked version of the same idea.",
      ],
    },
    {
      heading: "Gates, parameters and depth as the chain grows",
      body: [
        "Two different counts are easy to confuse. The parameter count of a trained QCNN is a constant per layer times the number of layers, about log₃ N for the paper’s 3-to-1 pooling. The gate count of a circuit grows with N. For the exact cluster-phase QCNN the Methods give 7N/2 · (1 − 3^(1−d)) + N · 3^(1−d) multi-qubit operations for depth d. That expression equals 7L/3 operations for each pooling layer acting on L qubits, summed over the first d − 1 layers, plus N/3^(d−1) for the last layer; we checked that both forms agree for every entry below.",
      ],
      table: {
        caption: "Multi-qubit operations in the exact QCNN, from the paper’s formula, evaluated for this page. Pooling divides the register by 3 per layer. N values are illustrations chosen as powers of 3.",
        headers: ["N", "Qubits left after 3 poolings", "d = 1", "d = 2", "d = 3", "d = 4"],
        rows: [
          ["27", "1", "27", "72", "87", "92"],
          ["81", "3", "81", "216", "261", "276"],
          ["243", "9", "243", "648", "783", "828"],
          ["729", "27", "729", "1,944", "2,349", "2,484"],
        ],
      },
      after: [
        "As d grows the count approaches 7N/2, so the circuit stays linear in N at any depth. At N = 100 and d = 4 the formula gives about 341 operations, comfortably below the 10³–10⁴ operations the authors estimate a Rydberg-atom array could run within its coherence time. The paper’s own 135-spin simulations would need 135, 360, 435 and 460 operations for d = 1 to 4 by the same formula.",
        "The trained network shows the other side of the count. Its 1,309 parameters for 15 qubits come from using general multi-qubit unitaries in four convolution layers plus pooling and a fully connected layer, not from a large number of layers. A fully general unitary on 15 qubits would have 4¹⁵ − 1 = 1,073,741,823 real parameters, so the QCNN is about 820,000 times smaller, which is the comparison behind the authors’ phrase doubly exponential reduction. The nine-qubit code’s 126 parameters are 2 × 63, and 63 = 4³ − 1 is the number of real parameters of a general three-qubit Hamiltonian in the Gell-Mann basis.",
      ],
    },
    {
      heading: "The paper’s numbers next to the follow-up work",
      body: [
        "The table lists the main quantitative results of the original paper and of the follow-ups opened for this page, with the authors’ reported values. Sizes and methods differ, so the rows are not a leaderboard; they show how the scale and the framing changed.",
      ],
      table: {
        caption: "QCNN results by year, as reported in each source opened on 30 December 2026.",
        headers: ["Year (posted)", "Authors", "System", "What was reported"],
        rows: [
          ["2018", "Cong, Choi, Lukin", "Exact QCNN, 135 spins (MPS); trained QCNN, 15 qubits; code, 9 qubits", "Phase diagram reproduced; sample-cost gain 1.73e^(0.28d); 14% and 50% lower logical error than Shor code under anisotropic noise"],
          ["2020", "Pesah, Cerezo, Wang, Volkoff, Sornborger, Coles", "Theory, numerics on 4 to 26 qubits", "Gradient variance bounded below by Ω(1/poly(n)); no barren plateau"],
          ["2021", "Herrmann and 17 co-authors (ETH Zurich)", "7 superconducting qubits, 10 × 10 grid of (h₁, h₂), 32,768 shots per point", "Average deviation from ideal 0.23 (QCNN) vs 0.34 (string order), published version"],
          ["2024", "Sander, McMahon, Zapletal, Hartmann", "Theory, two-dimensional toric code", "QCNN recognises Z₂ topological order and tolerates noise up to a threshold"],
          ["2024", "Bermejo, Braccia, Rudolph, Holmes, Cincio, Cerezo", "Classical shadows plus classical simulation, up to 1,024 qubits", "Test accuracy above 90% (1,024-qubit XXX chain); 84% (32-qubit cluster model, 200 training states)"],
        ],
      },
      after: [
        "Pesah and co-authors’ bound has a factor 1/50^(L−ℓ+1) for a parameter in layer ℓ of L, which stays polynomial in n only because L grows as log n. Their pooling-only model gives an average gradient size of 1/(2n^(log₂π − 1)), with exponent about 0.65; evaluated for this page that is 0.203 at n = 4 and 0.0055 at n = 1,024, small but not exponentially small. In the Herrmann experiment the preprint states that the QCNN reduced the number of measurements needed by a factor of 3 for depth 1 relative to direct string sampling, and the circuit used only two layers of CZ gates, one projective measurement and classical post-processing.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what it does not",
      body: [
        "Several readings of the paper go further than its text. The corrections below are based on the paper and the follow-ups listed in the references.",
      ],
      bullets: [
        "“QCNNs have a logarithmic-size circuit.” The parameters are logarithmic; the gates are linear in N, as the table above shows.",
        "“QCNNs give an exponential speed-up in phase recognition.” The paper reports a sample-cost reduction relative to direct sampling of single string orders, fitted over four depths. Bermejo and co-authors later showed that classical post-processing of shadow data reproduces QCNN classifiers on standard benchmarks.",
        "“The 2024 simulability result refutes the paper.” It does not touch the exact construction or the MERA and error-correction picture. It concerns randomly initialised QCNNs on datasets that are, in the authors’ words, locally easy, and it argues for harder benchmarks.",
        "“A QCNN learned a better error-correcting code than Shor’s.” Only for nine qubits, one logical qubit, specific Pauli noise models and fixed rates, and the gain for equal X, Y and Z errors was zero.",
        "“QCNNs were designed for images.” The paper classifies quantum states. Image classification with QCNNs came later and is not part of this work.",
        "“The 0.423 boundary was found by the QCNN.” The authors took it from infinite-size DMRG and used it to judge the QCNN.",
      ],
    },
    {
      heading: "Open questions as of December 2026",
      body: [
        "The central open question is the one Cerezo and co-authors posed in their 2023 perspective and Bermejo and co-authors applied to QCNNs: is there a phase-recognition or learning task on quantum data where a QCNN-like circuit trains efficiently and also cannot be reproduced by a classical algorithm with access to measurement data from the same states? Cerezo, Verdon, Huang, Cincio and Coles, in their 2023 overview of quantum machine learning, single out quantum data as a promising place to look for an advantage, but no such task has been demonstrated for QCNNs in the sources checked.",
        "Smaller questions remain open too. The sample-cost advantage over string orders was fitted on four depths and has not been tested on hardware beyond depth 1 on seven qubits. The error-correction idea has not been carried to larger codes or to circuit-level noise in the sources checked. And the two-dimensional extension by Sander and co-authors has so far been studied in theory and simulation, as far as the source opened here shows. The original paper’s outlook listed spin liquids, anyonic chains, non-translation-invariant versions with O(N) parameters and fault-tolerant operations; of these, the two-dimensional toric-code case is the one with a published follow-up among the sources opened here.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Convolutional Neural Networks (arXiv:1810.03787)",
      url: "https://arxiv.org/abs/1810.03787",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Confirmed title, the three authors, the abstract (O(log N) parameters, MERA and error-correction ingredients, SPT and error-correction examples), submission on 9 October 2018 and v2 on 2 May 2019, and the DOI 10.1038/s41567-019-0648-8.",
    },
    {
      title: "Quantum Convolutional Neural Networks, full text (PDF)",
      url: "https://arxiv.org/pdf/1810.03787",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read; checked affiliations, Eq. (2), the 0.423 critical point, N = 135 and bond dimensions 130 and 150, the 15-qubit 1,309-parameter training setup, the 1.73e^(0.28d) fit, the nine-qubit 126-parameter code with its 14% and 50% figures and noise rates, the gate-count formula and the Rydberg feasibility estimate.",
    },
    {
      title: "Quantum Convolutional Neural Networks (Harvard DASH record)",
      url: "https://dash.harvard.edu/entities/publication/c9283349-c04f-4731-bdf8-7b448651e695",
      publisher: "Harvard University",
      note: "Opened 30 December 2026. Checked the journal citation: Nature Physics 15, no. 12 (2019), pages 1273–1278, DOI 10.1038/s41567-019-0648-8.",
    },
    {
      title: "Absence of Barren Plateaus in Quantum Convolutional Neural Networks",
      url: "https://arxiv.org/pdf/2011.02966",
      publisher: "arXiv (Physical Review X)",
      note: "Opened 30 December 2026. Full text read; checked authors, the 2-design assumptions, Theorem 1 with its 1/50^(L−ℓ+1) factor, Corollary 1 (Ω(1/poly(n))), the pooling-only formula and the numerics on 4 to 26 qubits; DOI 10.1103/PhysRevX.11.041011.",
    },
    {
      title: "Realizing Quantum Convolutional Neural Networks on a Superconducting Quantum Processor to Recognize Quantum Phases (preprint)",
      url: "https://arxiv.org/pdf/2109.05909",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read; checked the 18 authors, the seven-qubit device, the boundary convention, the measurement-reduction factor of 3 for d = 1, and the description of two CZ layers plus measurement and post-processing.",
    },
    {
      title: "Realizing quantum convolutional neural networks on a superconducting quantum processor to recognize quantum phases",
      url: "https://www.nature.com/articles/s41467-022-31679-5",
      publisher: "Nature Communications",
      note: "Opened 30 December 2026. Checked the published version’s 32,768 shots per point, 10 × 10 parameter grid, about 1.6% readout error, the Boolean-function replacement of pooling and the average deviations 0.23 (QCNN) and 0.34 (string order).",
    },
    {
      title: "Quantum Convolutional Neural Networks are Effectively Classically Simulable",
      url: "https://arxiv.org/pdf/2408.12739",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read; checked authors, the low-bodyness and locally-easy argument, the four benchmark models, 1,024 qubits for the XXX chain with test accuracy above 90%, and 84% test accuracy for the 32-qubit cluster model; DOI 10.1103/8qt9-72ts.",
    },
    {
      title: "Does provable absence of barren plateaus imply classical simulability?",
      url: "https://arxiv.org/abs/2312.09121",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the 12 authors, submission on 14 December 2023, the perspective’s argument that barren-plateau-free models often live in classically simulable subspaces, and its listed caveats.",
    },
    {
      title: "Quantum Convolutional Neural Network for Phase Recognition in Two Dimensions",
      url: "https://arxiv.org/abs/2407.04114v1",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked authors, submission on 4 July 2024, the toric-code to paramagnet task, the noise-threshold statement and DOI 10.1103/vpyw-nszk.",
    },
    {
      title: "A class of quantum many-body states that can be efficiently simulated",
      url: "https://arxiv.org/abs/quant-ph/0610099",
      publisher: "arXiv (Physical Review Letters)",
      note: "Opened 30 December 2026. Checked that Vidal introduces MERA as a logarithmic-depth circuit with a particular causal structure and the DOI 10.1103/PhysRevLett.101.110501.",
    },
    {
      title: "Detection of Symmetry Protected Topological Phases in 1D",
      url: "https://arxiv.org/abs/1204.0704",
      publisher: "arXiv (Physical Review B)",
      note: "Opened 30 December 2026. Checked authors Pollmann and Turner, Phys. Rev. B 86, 125441 (2012), and the abstract on non-local order parameters for Z₂×Z₂ symmetry and string order in the Haldane phase.",
    },
    {
      title: "Challenges and Opportunities in Quantum Machine Learning",
      url: "https://arxiv.org/abs/2303.09491v1",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the five authors, the March 2023 date, the DOI 10.1038/s43588-022-00311-3 and the review’s focus on quantum data, trainability and where quantum advantage might arise.",
    },
  ],
};
